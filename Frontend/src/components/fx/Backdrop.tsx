import styles from './Backdrop.module.css';

/**
 * The page ground: graphite with a faint drawing-paper grid that fades out
 * below the fold. Static, decorative, costs nothing.
 */
const Backdrop: React.FC = () => <div className={styles.backdrop} aria-hidden="true" />;

export default Backdrop;
