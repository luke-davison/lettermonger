import { useEffect } from "react";
import { useKeyboardSetting } from "../context/KeyboardSettings";

const alphabet = "abcdefghijklmnopqrstuvwxyz ";
const standardAlphabet = ["ABCDEFGHI", "JKLMNOPQR", "STUVWXYZ"];
const qwertyAlphabet = ["QWERTYUIOP", "ASDFGHJKL", "ZXCVBNM"];

interface WildDialogProps {
  isOpen: boolean;
  onClose: () => void;
  onSelect: (char: string) => void;
}

export const WildDialog = ({ onSelect, isOpen }: WildDialogProps) => {
  const keyboardSetting = useKeyboardSetting();

  const keyboard =
    keyboardSetting === "standard" ? standardAlphabet : qwertyAlphabet;

  useEffect(() => {
    if (!isOpen) return;

    const listener = (event: globalThis.KeyboardEvent) => {
      const letters = alphabet.split("");
      if (letters.indexOf(event.key.toLowerCase()) !== -1) {
        onSelect(event.key);
      }
    };

    document.addEventListener("keydown", listener);
    return () => document.removeEventListener("keydown", listener);
  }, [isOpen, onSelect]);

  return (
    <dialog open={isOpen}>
      {keyboard.map((row) => (
        <div key={row}>
          {row.split("").map((char) => (
            <div key={char} onClick={() => onSelect(char)}>
              {char}
            </div>
          ))}
        </div>
      ))}
    </dialog>
  );
};
