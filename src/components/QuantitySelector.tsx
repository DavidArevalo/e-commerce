import { Button } from "@/components/ui/button";
import { ButtonGroup } from "@/components/ui/button-group";
import { Input } from "@/components/ui/input";
import { PlusIcon, MinusIcon } from "lucide-react";

interface Props {
  quantity: number;
  handleIncrement: () => void;
  handleDecrement: () => void;
}

export const QuantitySelector = ({ quantity, handleIncrement, handleDecrement }: Props) => {
  return (
    <div className="flex items-center">
      <div className="flex items-center">
        <Input
          value={quantity}
          readOnly
          className="w-10 text-center h-8 rounded-r-none focus-visible:ring-0 focus-visible:ring-offset-0 border-r-0 px-2 leading-none pointer-events-none"
          min={1}
        />
        <ButtonGroup orientation="vertical" className="gap-0 -ml-px h-8">
          <Button
            variant="outline"
            size="icon"
            className="h-4 w-5 rounded-l-none rounded-br-none border-t border-r border-b border-l-0 px-0 focus-visible:ring-0"
            onClick={handleIncrement}
            aria-label="Increment"
          >
            <PlusIcon className="h-2 w-2" />
          </Button>
          <Button
            variant="outline"
            size="icon"
            className="h-4 w-5 rounded-l-none rounded-tr-none border-r border-b border-l-0 px-0 focus-visible:ring-0"
            onClick={handleDecrement}
            disabled={quantity === 1}
            aria-label="Decrement"
          >
            <MinusIcon className="h-2 w-2" />
          </Button>
        </ButtonGroup>
      </div>
    </div>

  );
};