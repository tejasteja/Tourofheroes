import { ToastTypes } from "./toast-types";

export interface Toast {
    toastType: ToastTypes,
    msg: string
}
