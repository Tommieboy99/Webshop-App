import styles from './Home.module.css'
import { Link } from 'react-router'

function Home() {
    return (
        <main className={styles.homepage}>
            <div className={styles.heroWrapper}>
                <picture className={styles.picture}>
                    <source 
                        media="(max-width: 723px)"
                        srcSet='
                            /images/hero-mobile-1375.jpg 1375w, 
                            /images/hero-mobile-1100.jpg 1100w, 
                            /images/hero-mobile-800.jpg 800w
                        '
                        sizes='100vw'
                    />

                    <img src="/images/hero-mobile-1100.jpg" alt="" />
                </picture>
                <div className={styles.stickyWrapper}>
                    <div className={styles.cta}>
                        <Link className={styles.ctaLink} to="/store">
                            ORDER NOW
                        </Link>
                    </div>
                </div>
            </div>
        </main>
    )
}

export default Home