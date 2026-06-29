import { createGateway, createReceiver, createLogger } from 'buffertron-ujpo';

const config = {
  'gateway': {
    'bind': {
      'port': 3495,
      'address': 'localhost'
    },
    'senders': [
      {
        'url': 'http://127.0.0.1:3458/',
        'interval': 5000,
        'connectTimeout': 1000,
        'idleTimeout': 2000,
        'encoding': 'brotli'
      }
    ]
  },
  'receiver': {
    'listen': {
      'host': '127.0.0.1',
      'port': 3458
    },
    'maxBodySize': 2097152
  }
};

const logger = createLogger(`${process.pid}`);

const receiver = await createReceiver(config.receiver);
const receiverAddress = receiver.address();
logger.log(`Buffertron Receiver listening at ${receiverAddress.address}:${receiverAddress.port}`);

receiver.on('data', (messageCounter, timestamp, datasets, data, encodedData, encoding) => {
  if (datasets.length === 0) {
    return;
  }
  const rate = data.length > 0 ? (encodedData.length / data.length * 100).toFixed(1) + ' %' : 'n/a';
  logger.info(`RX ${encodedData.length} bytes with ${datasets.length} dataset${datasets.length === 1 ? '': 's'} (${rate} of ${data.length} bytes, ${encoding})`);
  logger.info(JSON.stringify(JSON.parse(String(data)), null, 2));
  for (const dataset of datasets) {
    logger.info(JSON.stringify(dataset.data));
  }
});

const gateway = await createGateway(config.gateway);
const gatewayAddress = gateway.address();
logger.log(`Buffertron Gateway listening at ${gatewayAddress.address}:${gatewayAddress.port}/udp`);
