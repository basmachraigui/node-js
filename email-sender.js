const nodemailer = require("nodemailer");


let transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: "tonemail@gmail.com",        
    pass: "ton_mot_de_passe_app",    
  },
});

// Définir le mail
let mailOptions = {
  from: "tonemail@gmail.com",        
  to: "destinataire@example.com",     
  subject: "Test Email Node.js",
  text: "Bonjour ! Ceci est un test depuis Node.js",
};

transporter.sendMail(mailOptions, function (error, info) {
  if (error) {
    console.log("Erreur :", error);
  } else {
    console.log("Email envoyé :", info.response);
  }
});