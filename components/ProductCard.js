import styles from "../styles/ProductCard.module.css";

export default function ProductCard({
  image,
  title = "PRODUCT NAME",
  outOfStock = false,
}) {
  return (
    <div className={styles.card}>
      <div className={styles.imageWrapper}>
        <img
          src={image}
          alt={title}
          className={styles.productImage}
        />

        {outOfStock && (
          <div className={styles.overlay}>
            <span>OUT OF STOCK</span>
          </div>
        )}
      </div>

      <h3 className={styles.title}>{title}</h3>

      <p className={styles.priceText}>
        Sign in or Create an account to see pricing
      </p>
    </div>
  );
}

