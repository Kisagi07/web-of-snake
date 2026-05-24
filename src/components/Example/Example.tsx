import { mergeProps, type ParentComponent } from "solid-js"
import styles from "./Example.module.css"

export interface ExampleBaseProps {
    column?: number
}

const ExampleBase: ParentComponent<ExampleBaseProps> = (props) => {
    const merged = mergeProps({column: 3}, props)
    return (
        <div class={styles.examples} style={{
            "--column": `${merged.column}`
        }}>
            {props.children}
        </div>
    )
}

interface ItemProps {
    variant: string;
    id: string
}
const Item: ParentComponent<ItemProps> = (props) => {
    return (<div class={styles.example}>
        <p class={styles.exampleDetail}><span>{props.variant}</span><span>{props.id}</span></p>
        <div class={styles.exampleContent}>
            {props.children}
        </div>
    </div>)
}

export const Example = Object.assign(ExampleBase, { Item });