import { ServiceUnavailableException } from '@nestjs/common';
import { ConnectionStates, type Connection } from 'mongoose';
import { HealthController } from './health.controller';

function mockConnection(
  readyState: ConnectionStates,
  ping?: jest.Mock,
): Connection {
  return {
    readyState,
    db: ping ? { admin: () => ({ ping }) } : undefined,
  } as unknown as Connection;
}

describe('HealthController', () => {
  it('returns ok when connected and ping succeeds', async () => {
    const ping = jest.fn().mockResolvedValue({ ok: 1 });
    const controller = new HealthController(
      mockConnection(ConnectionStates.connected, ping),
    );

    const result = await controller.check();

    expect(ping).toHaveBeenCalledTimes(1);
    expect(result.status).toBe('ok');
    expect(result.database).toBe('connected');
    expect(typeof result.timestamp).toBe('string');
  });

  it('throws 503 when disconnected', async () => {
    const controller = new HealthController(
      mockConnection(ConnectionStates.disconnected),
    );

    await expect(controller.check()).rejects.toBeInstanceOf(
      ServiceUnavailableException,
    );
  });

  it('throws 503 when connected state has no db handle', async () => {
    const controller = new HealthController(
      mockConnection(ConnectionStates.connected),
    );

    await expect(controller.check()).rejects.toBeInstanceOf(
      ServiceUnavailableException,
    );
  });

  it('throws 503 when ping fails', async () => {
    const ping = jest.fn().mockRejectedValue(new Error('ping failed'));
    const controller = new HealthController(
      mockConnection(ConnectionStates.connected, ping),
    );

    await expect(controller.check()).rejects.toBeInstanceOf(
      ServiceUnavailableException,
    );
  });
});
