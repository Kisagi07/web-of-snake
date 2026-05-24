import type { ComponentProps } from "solid-js";
import { mergeProps, Show, splitProps } from "solid-js";

import styles from "./ImageDecoration.module.css";

const ALPHA = "abcdefghijklmnopqrstuvwxyz";
const NUMERIC = "0123456789";

export interface ImageDecorationProps extends ComponentProps<"img"> {
	variant?: "bracket" | "readout";
}

export const ImageDecoration = (props: ImageDecorationProps) => {
	const merged = mergeProps({ variant: "bracket" as const }, props);
	const [local, rest] = splitProps(merged, ["width", "height", "variant"]);

	const buf = crypto.getRandomValues(new Uint8Array(21));
	const r = (offset: number, len: number, chars: string) =>
		Array.from({ length: len }, (_, i) => chars[buf[offset + i] % chars.length]).join("");

	const feedNum  = r(0,  2, NUMERIC);
	const idNum    = r(2,  5, NUMERIC);
	const blAlpha1 = r(7,  3, ALPHA);
	const blAlpha2 = r(10, 2, ALPHA);
	const blNum    = r(12, 2, NUMERIC);
	const brAlpha  = r(14, 3, ALPHA);
	const brNum    = r(17, 4, NUMERIC);

	const isReadout = () => local.variant === "readout";

	return (
		<div
			class={isReadout() ? `${styles.container} ${styles.readout}` : styles.container}
			style={{
				"--width": `${local.width}px`,
				"--height": `${local.height}px`,
				"--aspect-ratio": `${local.width}/${local.height}`,
			}}
		>
			<span class={styles.topRightCorner} />
			<span class={styles.id}>
				<Show when={isReadout()}>
					<span>FEED · {feedNum}</span>
				</Show>
				<span>
					<span class={styles.idLabel}>{isReadout() ? "STABLE" : "ID"}</span>
					{isReadout() ? " · " : "·"}
					{idNum}
				</span>
			</span>
			<span class={styles.bottomLeftText}>
				<span>
					<span class={styles.alpha}>{blAlpha1}</span>{" "}
					{blAlpha2}-{blNum}
				</span>{" "}
				<Show
					when={!isReadout()}
					fallback={<span class={styles.linkOK}>LINK OK</span>}
				>
					&middot;{" "}
					<span class={styles.bottomRight}>
						<span class={styles.alpha}>{brAlpha}</span>{" "}
						{brNum}
					</span>
				</Show>
			</span>
			<span class={styles.borderTop} />
			<span class={styles.loading}>| Loading [{rest.alt ?? "Image"}] |</span>
			<img
				loading="lazy"
				{...rest}
				width={local.width}
				height={local.height}
				alt={rest.alt ?? ""}
			/>
			<span class={styles.borderBottom} />
		</div>
	);
};
