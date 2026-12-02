import styles from "@/styles/NotFound.module.css";

export default function NotFound() {
  return (
    <>
      <title>404: This page could not be found</title>
      <div className={styles.container}>
        <div>
          <h1>404</h1>
          <h2>This page could not be found.</h2>
        </div>
      </div>
    </>
  );
}
