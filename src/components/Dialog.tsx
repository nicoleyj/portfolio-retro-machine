import { useEffect, useRef } from "react";
import { DIALOGS, type DialogId } from "../data/dialogs";
import { CONTACT_URL } from "../data/site";

type DialogProps = {
	open: DialogId | null;
	onClose: () => void;
};

export default function Dialog({ open, onClose }: DialogProps) {
	const dialogRef = useRef<HTMLDialogElement>(null);
	const closeRef = useRef<HTMLButtonElement>(null);

	useEffect(() => {
		const el = dialogRef.current;
		if (!el) return;
		if (open && !el.open) {
			el.showModal();
			closeRef.current?.focus();
		}
		if (!open && el.open) el.close();
	}, [open]);

	return (
		<dialog
			ref={dialogRef}
			className="dialog"
			id="dialog"
			aria-labelledby="dialog-title"
			onClose={onClose}
			onClick={(e) => {
				if (e.target === e.currentTarget) onClose();
			}}
		>
			<div className="dialog__card">
				<button
					ref={closeRef}
					type="button"
					className="dialog__close"
					onClick={onClose}
				>
					Close
				</button>
				<div id="dialog-body">{open && DIALOGS[open]}</div>
				<a
					className="dialog__hello"
					href={CONTACT_URL}
					target="_blank"
					rel="noopener noreferrer"
				>
					Say hello <span aria-hidden="true">↗</span>
				</a>
			</div>
		</dialog>
	);
}
