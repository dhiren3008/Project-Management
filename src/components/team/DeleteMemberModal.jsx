import { X } from "lucide-react";

const DeleteMemberModal = ({ member, onClose, onConfirm }) => {
  if (!member) return null;

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm flex items-center justify-center p-4"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-md bg-[#FCFBF7] rounded-xl border border-[#0F1E33]/15 shadow-xl p-6 space-y-4"
      >
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-semibold text-[#0F1E33]">
            Delete Team Member
          </h3>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="p-1.5 rounded-lg text-[#0F1E33]/60 hover:text-[#0F1E33] hover:bg-[#F4F0E8] cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <p className="text-sm text-[#0F1E33]/80">
          Are you sure you want to remove{" "}
          <span className="font-semibold text-[#0F1E33]">{member.name}</span>{" "}
          from the team? This action cannot be undone.
        </p>

        <div className="pt-2 flex items-center justify-end gap-2">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-lg border border-[#0F1E33]/20 text-[#0F1E33] text-sm font-medium hover:bg-[#F4F0E8] cursor-pointer"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={onConfirm}
            className="px-4 py-2 rounded-lg bg-red-600 text-white text-sm font-medium hover:bg-red-700 cursor-pointer"
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  );
};

export default DeleteMemberModal;
