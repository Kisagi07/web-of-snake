import type { ComponentProps } from "solid-js";
import { mergeProps, Show, splitProps } from "solid-js";

import styles from "./ImageDecoration.module.css";

type CharSet = "alpha" | "numeric" | "mix";

const ALPHA = "abcdefghijklmnopqrstuvwxyz";
const NUMERIC = "0123456789";
const CHARSET: Record<CharSet, string> = {
	alpha: ALPHA,
	numeric: NUMERIC,
	mix: ALPHA + NUMERIC,
};

const randomString = (length: number, charset: CharSet = "mix"): string => {
	const chars = CHARSET[charset];
	return crypto
		.getRandomValues(new Uint8Array(length))
		.reduce((acc, n) => acc + chars[n % chars.length], "");
};

export interface ImageDecorationProps extends ComponentProps<"img"> {
    variant?: "bracket" | "readout"
}

export const ImageDecoration = (props: ImageDecorationProps) => {
    const merged = mergeProps({variant: 'bracket'}, props)
	const [local, rest] = splitProps(merged, ["width", "height", "style"]);

    const cls = () => [styles.container, rest.variant === 'readout' ? styles.readout : ''].join(' ')

	return (
		<div
			class={cls()}
			style={{
				"--width": `${local.width}px`,
				"--height": `${local.height}px`,
				"--aspect-ratio": `${local.width}/${local.height}`,
			}}
		>
			<span class={styles.topRightCorner}></span>
			<span class={styles.id}>
				<Show when={merged.variant === "readout"}>
					<span>FEED · {randomString(2, 'numeric')}</span>
				</Show>
				<span>
                    <span class={styles.idLabel}>
                        {merged.variant === "readout" ? "STABLE" : "ID"}
                    </span>
                    {merged.variant === "readout" ? " · " : "·"}
                    {randomString(5, "numeric")}
                </span>
			</span>
			<span class={styles.bottomLeftText}>
				<span>
					<span class={styles.alpha}>{randomString(3, "alpha")}</span>{" "}
					{randomString(2, "alpha")}-{randomString(2, "numeric")}
				</span>{" "}
				<Show when={merged.variant === 'bracket'}>&middot;{" "}</Show>
				<Show when={merged.variant === 'bracket'} fallback={<span class={styles.linkOK}>LINK OK</span>}>
				<span class={styles.bottomRight}>
					<span class={styles.alpha}>{randomString(3, "alpha")}</span>{" "}
					{randomString(4, "numeric")}
				</span>
				</Show>
			</span>
			<span class={styles.borderTop}></span>
			<span class={styles.loading}>| Loading [{merged.alt ?? 'Image'}] |</span>
			<img
				loading="lazy"
				{...rest}
				width={local.width}
				height={local.height}
				alt={rest.alt ?? ""}
			/>
			<span class={styles.borderBottom}></span>
		</div>
	);
};
