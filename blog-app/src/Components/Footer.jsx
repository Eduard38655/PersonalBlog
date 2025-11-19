import styles from "../StylesCss/Footer.module.css";
function Footer(params) {
  return (
    <>
      <footer className={styles.Footer}>
        <div>
          <h5>Global Gazette</h5>

          <i className="fa-brands fa-square-facebook"></i>
          <i className="fa-brands fa-twitter"></i>
          <i className="fa-brands fa-instagram"></i>
          <i className="fa-brands fa-github"></i>
        </div>

        <p>© 2025 Global Gazette. All rights reserved.</p>
      </footer>
    </>
  );
}

export default Footer;
