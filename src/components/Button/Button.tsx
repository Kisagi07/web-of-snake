import { children, JSXElement, mergeProps, ParentComponent, Show, ValidComponent } from "solid-js";

import styles from "./Button.module.css"

export interface ButtonProps<T extends ValidComponent = 'button'> {
    variant?: 'secondary' | "default" | 'ghost' | 'error';
    disabled?: boolean;
    hideSecondDecoration?: boolean;
    icon?: JSXElement
}

export const Button: ParentComponent<ButtonProps> = (props) => {
    const merged = mergeProps({variant: 'default' as ButtonProps['variant'], disabled: false,
        hideSecondDecoration: false
    }, props);
    const resolved = children(() => props.children);
    const iconResolved = children(() => merged.icon || "♦")
    const hasChildren = () => {
        const c = resolved()
        return Array.isArray(c) ? c.length > 0 : c != null
    }

    const cls = () => [styles.button, merged.variant !== 'default' ? styles[merged.variant as keyof typeof styles] : '', !hasChildren() ? styles.square : ''].join(' ');
    const showSecondDecoration = () => !merged.disabled && merged.variant !== 'ghost'

    return (
        <button disabled={merged.disabled} class={cls()}>
            <span class={`${styles.buttonDecoration} ${styles.diamond}`}>{iconResolved()}</span> 
            {" "}{resolved()}{" "}
            <Show when={showSecondDecoration() && !merged.hideSecondDecoration}>
                <span class={styles.buttonDecoration}>&gt;&gt;</span>
            </Show>
        </button>
    )
}