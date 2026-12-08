const { Resend } = require("resend");

const resend = new Resend(process.env.RESEND_API_KEY);

exports.handler = async (event) => {
  if (event.httpMethod !== "POST") {
    return {
      statusCode: 405,
      body: JSON.stringify({ message: "Method not allowed." }),
    };
  }

  try {
    const { name, email, company, story } = JSON.parse(event.body);

    if (!name || !email || !story) {
      return {
        statusCode: 400,
        body: JSON.stringify({
          message: "Name, email and story are required.",
        }),
      };
    }

   const { data, error } = await resend.emails.send({
  from: "Portfolio Contact <onboarding@resend.dev>",
  to: "poojaujoshi2@gmail.com",
  replyTo: email,
  subject: `New Portfolio Message from ${name}`,
  text: `Name: ${name}
  Email: ${email}
  Company: ${company || "Not provided"}

  Story:
  ${story}`,
  });

  if (error) {
    console.error("RESEND ERROR:", error);
    return {
      statusCode: 500,
      body: JSON.stringify({
        message: "Email could not be sent. Please try again.",
      }),
    };
  }

  console.log("EMAIL SENT:", data.id);
    return {
      statusCode: 200,
      body: JSON.stringify({
        message: "Your story has been sent successfully!",
      }),
    };
  } catch (error) {
    console.error("EMAIL ERROR:", error);

    return {
      statusCode: 500,
      body: JSON.stringify({
        message: "Something went wrong while sending your message.",
      }),
    };
  }
};


