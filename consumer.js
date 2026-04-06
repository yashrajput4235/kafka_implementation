const { Kafka } = require('kafkajs');

const kafka = new Kafka({
  clientId: 'switchit-worker',
  brokers: ['3.27.75.156:9092']
});

const consumer = kafka.consumer({ groupId: 'test-group-2' }); // 👈 change here

const run = async () => {
  await consumer.connect();
  await consumer.subscribe({ topic: 'test-topic', fromBeginning: true });

  await consumer.run({
    eachMessage: async ({ message }) => {
      console.log("Received:", message.value.toString());
    }
  });
};

run();