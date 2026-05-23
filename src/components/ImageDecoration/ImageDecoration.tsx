import type { ComponentProps } from "solid-js";
import { splitProps } from "solid-js";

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

export interface ImageDecorationProps extends ComponentProps<"img"> {}

export const ImageDecoration = (props: ImageDecorationProps) => {
	const [local, rest] = splitProps(props, ["width", "height", "style"]);

	return (
		<div
			class={styles.container}
			style={{
				"--width": `${local.width}px`,
				"--height": `${local.height}px`,
				"--aspect-ratio": `${local.width}/${local.height}`,
			}}
		>
			<span class={styles.topRightCorner}></span>
			<span class={styles.id}>ID-{randomString(5,'numeric')}</span>
			<span class={styles.bottomLeftText}>
				<span>
					<span class={styles.alpha}>{randomString(3, "alpha")}</span> {randomString(2, "alpha")}-
					{randomString(2, "numeric")}
				</span>{" "}
				&middot;{" "}
				<span>
					<span class={styles.alpha}>{randomString(3, "alpha")}</span> {randomString(4, "numeric")}
				</span>
			</span>
			<img
				loading="lazy"
				{...rest}
				width={local.width}
				height={local.height}
				alt={rest.alt ?? ""}
			/>
		</div>
	);
};
