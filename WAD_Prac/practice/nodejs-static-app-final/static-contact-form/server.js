const express = require('express');
const bodyParser = require('body-parser');
const mongoose = require('mongoose');

const app = express();
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static('public'));

// MongoDB connection
mongoose.connect('mongodb+srv://mansiwagh892:AuwexzIBAKDrwMD6@cluster0.p8m2ycu.mongodb.net/', {
  useNewUrlParser: true,
  useUnifiedTopology: true
});

const contactSchema = new mongoose.Schema({
  name: String,
  email: String,
  message: String
});
const Contact = mongoose.model('Contact', contactSchema);

// Form submission route
app.post('/submit-form', (req, res) => {
  const newContact = new Contact(req.body);
  newContact.save().then(() => {
    res.send('<h2>Thank you! Your message has been received.</h2>');
  }).catch(err => {
    res.status(400).send('Error saving to database');
  });
});

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
