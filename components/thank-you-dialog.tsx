// "use client";

// import { CheckCircle } from "lucide-react";
// import {
//   Dialog,
//   DialogContent,
//   DialogDescription,
//   DialogTitle,
// } from "@/components/ui/dialog";

// export default function ThankYouDialog({
//   open,
//   onClose,
// }: {
//   open: boolean;
//   onClose: () => void;
// }) {
//   return (
//     <Dialog open={open} onOpenChange={(next) => !next && onClose()}>
//       <DialogContent className="max-w-sm text-center">
//         <CheckCircle className="mx-auto h-14 w-14 text-green-500" />
//         <DialogTitle className="text-2xl">Thank You!</DialogTitle>
//         <DialogDescription>
//           Your details have been submitted successfully.
//         </DialogDescription>
//         <button
//           type="button"
//           onClick={onClose}
//           className="mx-auto rounded-md bg-[#00418d] px-8 py-2 font-medium text-white"
//         >
//           Close
//         </button>
//       </DialogContent>
//     </Dialog>
//   );
// }




"use client";

import { CheckCircle } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog";

export default function ThankYouDialog({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  return (
    <Dialog open={open} onOpenChange={(next) => !next && onClose()}>
      <DialogContent className="w-[90%] max-w-sm rounded-xl border-2 border-yellow-400 bg-[#00418d] text-center text-white">
        <CheckCircle className="mx-auto h-14 w-14 text-green-500" />
        <DialogTitle className="text-2xl">Thank You!</DialogTitle>
        <DialogDescription className="text-base text-white">
          Your details have been submitted successfully.
        </DialogDescription>
        <button
          type="button"
          onClick={onClose}
          className="mx-auto rounded-md bg-yellow-400 px-8 py-2 font-semibold text-[#173b67]"
        >
          Close
        </button>
      </DialogContent>
    </Dialog>
  );
}
