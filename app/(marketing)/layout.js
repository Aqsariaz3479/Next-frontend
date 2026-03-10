import Link from "next/link";
import styles from "./layout.module.css";
export default function MarketingLayout({children}) {
    return (
        <div>
            <nav className={styles.nav}>
                <h2>SkillForge</h2>
                <div className={styles.link}>
                    <Link href="/">Home</Link>
                    <Link href="/abou">About</Link>
                    <Link href="/pricing">Pricing</Link>
                    <Link href="/dashboard">Dashboard</Link>
                </div>
            </nav>
            <main className={styles.main}>{children}</main>
            <footer className={styles.footer}>SkillForge 2026. All rights are reserved.</footer>
        </div>
    )
}