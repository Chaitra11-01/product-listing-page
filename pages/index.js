import Head from "next/head";
import Header from "../components/Header";
import ProductCard from "../components/ProductCard";
import Footer from "../components/Footer";
import styles from "../styles/Home.module.css";
import { useState } from "react";

export default function Home({ products }) {
  return (
    <>
      <Head>
        <title>Product Listing Page | Appscrip</title>
        <meta
          name="description"
          content="Discover our curated collection of products"
        />
      </Head>

      <Header />

      {/* Hero */}
      <section className={styles.hero}>
        <h1>DISCOVER OUR PRODUCTS</h1>
        <p>
          Lorem ipsum dolor sit amet consectetur. Amet est posuere rhoncus
          scelerisque.
        </p>
      </section>

      {/* Toolbar */}
      <div className={styles.toolbar}>
        <span>{products.length} ITEMS</span>
        <span className={styles.hideFilter}>HIDE FILTER</span>
        <select>
          <option>RECOMMENDED</option>
          <option>NEWEST FIRST</option>
          <option>PRICE: LOW TO HIGH</option>
          <option>PRICE: HIGH TO LOW</option>
        </select>
      </div>
    

      {/* Content */}
      <main className={styles.content}>
        <aside className={styles.filters}>
          <label>
            <input type="checkbox" /> CUSTOMIZABLE
          </label>

          <div className={styles.filterGroup}>
            <p>IDEAL FOR</p>
            <span>All</span>
          </div>

          <div className={styles.filterGroup}>
            <p>OCCASION</p>
            <span>All</span>
          </div>

          <div className={styles.filterGroup}>
           <p>WORK</p>
           <span>All</span>
          </div>
        </aside>

        <section className={styles.products}>
          {products.map((product) => (
            <ProductCard
              key={product.id}
              image={product.image}
              title={product.title}
            />
          ))}

        </section>
      </main>


      <Footer />
    </>
  );
}

export async function getServerSideProps() {
  const res = await fetch("https://fakestoreapi.com/products");
  const products = await res.json();

  return { props: { products } };
}
