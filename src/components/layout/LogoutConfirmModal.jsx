import { AlertTriangle } from "lucide-react";
import Modal from "../common/Modal";

const LogoutConfirmModal = ({ isOpen, userName, onClose, onConfirm }) => {
  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Confirm Logout"
      titleId="logout-confirm-modal-title"
      maxWidth="max-w-md"
    >
      <div className="flex items-start gap-3">
        <div className="p-2 rounded-lg bg-amber-50 text-amber-600 shrink-0">
          <AlertTriangle className="h-5 w-5" aria-hidden="true" />
        </div>
        <p className="text-sm text-[#0F1E33]/80">
          Are you sure you want to log out
          {userName ? (
            <>
              {" "}
              of <span className="font-semibold text-[#0F1E33]">{userName}</span>
            </>
          ) : null}
          ? You will need to sign in again to access your workspace.
        </p>
      </div>

      <div className="pt-2 flex items-center justify-end gap-2">
        <button
          type="button"
          data-autofocus
          onClick={onClose}
          className="px-4 py-2 rounded-lg border border-[#0F1E33]/20 text-[#0F1E33] text-sm font-medium hover:bg-[#F4F0E8] transition-colors cursor-pointer"
        >
          Cancel
        </button>
        <button
          type="button"
          onClick={onConfirm}
          className="px-4 py-2 rounded-lg bg-red-600 text-white text-sm font-medium hover:bg-red-700 transition-colors cursor-pointer"
        >
          Logout
        </button>
      </div>
    </Modal>
  );
};

export default LogoutConfirmModal;
