import { ParentComponent } from "solid-js"
import styles from "./Numbering.module.css"

export const Numbering : ParentComponent = (props) => {
    return <span class={styles.numbering}>{props.children}</span>
}