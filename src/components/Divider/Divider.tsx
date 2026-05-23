import styles from "./Divider.module.css"

export interface DividerProps {
    
}

export const Divider = () => {
    return (
        <span class={styles.divider}><span>♦</span></span>
    )
}