import { Outlet } from "react-router"
import styles from "./styles/index.module.css"

export const HomePage = () => {
    return(
        <div className={styles.wrapper}>
        
        <header className={styles.header}>header</header>
        <main className={styles.main}>
            <section>section</section>
            <Outlet/>
        </main>
        <nav className={styles.navbar}>sidebar</nav>
        </div>
    )
}