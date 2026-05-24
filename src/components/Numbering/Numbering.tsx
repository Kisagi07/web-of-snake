import type { ParentComponent } from "solid-js"
import { mergeProps, Show } from "solid-js";
import styles from "./Numbering.module.css";

export interface NumberingProps {
	showDiamond?: boolean;
    variant?: "status" | 'tag' | 'solid';
    color?: 'neutral' | 'success' | 'error' | 'primary' | 'info'
}
export const Numbering: ParentComponent<NumberingProps> = (props) => {
	const merged = mergeProps({ showDiamong: false, variant: "tag", color: 'primary' }, props);

    const cls = () => [styles.numbering, merged.variant !== 'tag' ? styles[merged.variant] : '',
        merged.color !== 'neutral' ? styles[merged.color] : ''
    ].join(" ");

	return (
		<span class={cls()}>
			<Show when={merged.showDiamond}>◆ </Show>
			{props.children}
		</span>
	);
};
