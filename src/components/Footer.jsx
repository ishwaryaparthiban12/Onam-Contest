 function Footer() {

  const feedback = [
    {
      id: 1,
      name: "Anjali",
      message: "The Sadhya was delicious and tasted just like homemade Kerala food!",
      rating: "⭐⭐⭐⭐⭐"
    },
    {
      id: 2,
      name: "Rahul",
      message: "Loved the variety of traditional dishes. The payasam was amazing!",
      rating: "⭐⭐⭐⭐⭐"
    },
    {
      id: 3,
      name: "Meera",
      message: "Very fresh and tasty food. The delivery was also quick.",
      rating: "⭐⭐⭐⭐"
    },
    {
      id: 4,
      name: "Arjun",
      message: "A wonderful Onam experience. The Avial and Sambar were excellent!",
      rating: "⭐⭐⭐⭐⭐"
    },
    {
      id: 5,
      name: "Lakshmi",
      message: "Beautifully prepared Sadhya with authentic Kerala flavours. Highly recommended!",
      rating: "⭐⭐⭐⭐⭐"
    }
  ];


  return (

    <footer className="footer">

      {/* ONAM HISTORY */}

      <div className="footer-history">

        <h2>
          🌼 About Onam
        </h2>

        <p>
          Onam is the traditional harvest festival
          of Kerala. It is celebrated with joy,
          family gatherings, traditional games,
          beautiful Pookalams and the delicious
          Onam Sadhya.
        </p>

        <p>
          According to Kerala tradition, Onam
          celebrates the annual visit of King
          Mahabali. The festival represents
          happiness, prosperity, togetherness
          and equality.
        </p>

        <p>
          The grand Onam Sadhya is served on a
          banana leaf and includes a variety of
          traditional vegetarian dishes, curries,
          pickles, snacks and delicious Payasam.
        </p>

      </div>


      {/* CUSTOMER FEEDBACK */}

      <div className="feedback-section">

        <h2>
          💬 Customer Feedback
        </h2>

        <div className="feedback-grid">

          {feedback.map((item) => (

            <div
              className="feedback-card"
              key={item.id}
            >

              <div className="customer-icon">
                👤
              </div>

              <h3>
                {item.name}
              </h3>

              <p className="rating">
                {item.rating}
              </p>

              <p>
                "{item.message}"
              </p>

            </div>

          ))}

        </div>

      </div>


      {/* FOOTER CONTACT */}

      <div className="footer-contact">

        <h2>
          🌼 Onam Sadhya
        </h2>

        <p>
          Authentic Kerala Sadhya delivered
          with love ❤️
        </p>

        <p>
          📞 +91 98765 43210
        </p>

        <p>
          📧 onamsadhya@example.com
        </p>

      </div>


      {/* COPYRIGHT */}

      <div className="copyright">

        <p>
          © 2026 Onam Sadhya. All Rights Reserved.
        </p>

        <p>
          Made with ❤️ using React JS
        </p>

      </div>

    </footer>

  );

}

export default Footer;