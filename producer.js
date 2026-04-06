const { Kafka } = require('kafkajs');

const kafka = new Kafka({
  clientId: 'switchit-app',
  brokers: ['3.27.75.156:9092'] // EC2 public IP
});

const producer = kafka.producer();

const sendMessage = async () => {
  await producer.connect();

  await producer.send({
    topic: 'test-topic',
    messages: [
      { value: JSON.stringify({ msg: "Hello Yash 🚀" }) }
    ]
  });

  console.log("Message sent!");
  await producer.disconnect();
};

sendMessage();