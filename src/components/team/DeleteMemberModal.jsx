import Modal from "../common/Modal";

const DeleteMemberModal = ({ member, onClose, onConfirm }) => {
  return (
    <Modal
      isOpen={Boolean(member)}
      onClose={onClose}
      title="Delete Team Member"
      titleId="delete-member-modal-title"
      maxWidth="max-w-md"
    >
      <p className="text-sm text-[#0F1E33]/80">
        Are you sure you want to remove{" "}
        <span className="font-semibold text-[#0F1E33]">{member?.name}</span>{" "}
        from the team? This action cannot be undone.
      </p>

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
          Delete
        </button>
      </div>
    </Modal>
  );
};

export default DeleteMemberModal;
