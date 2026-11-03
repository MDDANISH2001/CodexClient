import { useEffect, useState } from "react";
import { IoClose } from "react-icons/io5";

interface DialogBoxProps {
  isOpen: boolean;
  setIsOpen: React.Dispatch<React.SetStateAction<boolean>>;
  children: React.ReactNode;
}
export const DialogBox: React.FC<DialogBoxProps> = ({
  isOpen,
  setIsOpen,
  children,
}) => {
  const [animationClass, setAnimationClass] = useState("");

  useEffect(() => {
    if (isOpen) {
      setAnimationClass("animate-in");
    } else {
      setAnimationClass("animate-out");
    }
  }, [isOpen]);

  if (!isOpen && !animationClass) return null;

  const handleAnimationEnd = () => {
    if (!isOpen) {
      setAnimationClass("");
    }
  };

  return (
    <div
      className={`
        fixed inset-0 justify-center items-center bg-black/50 z-50
        transition-all duration-300 ease-in-out
        ${animationClass === "animate-in" ? "flex" : "hidden"}
        `}
      onAnimationEnd={handleAnimationEnd}
    >
      <div
        className={`relative min-w-1/3 min-h-1/3 max-w-[95vw] max-h-[90vh] overflow-y-auto transition-all ease-in-out duration-500 bg-zinc-800 rounded-[10px] flex justify-center items-center
            ${
              animationClass === "animate-in"
                ? "opacity-100 size-fit"
                : "opacity-0 size-0"
            }
        `}
      >
        <button
          onClick={() => setIsOpen(false)}
          className="absolute cursor-pointer top-2 right-2 text-white hover:text-gray-300 transition-colors duration-200 p-2 rounded-lg"
        >
          <IoClose className="w-6 h-6" />
        </button>
        {children}
      </div>
    </div>
  );
};
