import Links from "next/link";
import React from "react";
import styles from "./layout.module.css";
export default function PlatformLayout({children}){
    return (
        <>
        {children}
        <div className={styles.container}> 
            <aside className={styles.aside}>
                <nav className={styles.navbar}>
                    <Links href="/courses" className={styles.links}>courses</Links>
                    <Links href="/blog" className={styles.links}>blog</Links>
                    <Links href="/mentors" className={styles.links}>mentors</Links>
                    <Links href="/paths" className={styles.links}>paths</Links>
                    <Links href="/categories" className={styles.links}>categories</Links>
                </nav>
            </aside>
        </div>
        </>
    );
}