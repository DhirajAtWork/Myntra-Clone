const Footer = () => {
  return (
    <footer>
      <div className="footer_container">
        <div className="footer_column">
          <h3>ONLINE SHOPPING</h3>
          <a href="#men">Men</a>
          <a href="#women">Women</a>
          <a href="#kids">Kids</a>
          <a href="#home-living">Home &amp; Living</a>
          <a href="#beauty">Beauty</a>
          <a href="#gift-card">Gift Card</a>
          <a href="#insider">Myntra Insider</a>
        </div>

        <div className="footer_column">
          <h3>CUSTOMER POLICIES</h3>
          <a href="#contact">Contact Us</a>
          <a href="#faq">FAQ</a>
          <a href="#tnc">T&amp;C</a>
          <a href="#terms">Terms Of Use</a>
          <a href="#track">Track Orders</a>
          <a href="#shipping">Shipping</a>
          <a href="#returns">Returns</a>
        </div>

        <div className="footer_column">
          <h3>USEFUL LINKS</h3>
          <a href="#blog">Blog</a>
          <a href="#careers">Careers</a>
          <a href="#site-map">Site Map</a>
          <a href="#corporate">Corporate Information</a>
          <a href="#whitehat">Whitehat</a>
          <a href="#cleartrip">Cleartrip</a>
        </div>
      </div>
      <hr />

      <div className="copyright">
        © {new Date().getFullYear()} Myntra Clone. Built with React &amp; MongoDB.
      </div>
    </footer>
  );
};

export default Footer;
