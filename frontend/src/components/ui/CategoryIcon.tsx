import { Icon } from "@iconify/react";

type CategoryIconProps = {
  category: string;
  size?: "sm" | "md";
};

const categoryStyles: Record<
  string,
  {
    icon: string;
    color: string;
    background: string;
  }
> = {
  食費: {
    icon: "tdesign:rice-ball",
    color: "text-orange-600 dark:text-orange-400",
    background: "bg-orange-100 dark:bg-orange-500/20",
  },
  雑費: {
    icon: "lucide-lab:bottle-spray",
    color: "text-blue-600 dark:text-blue-400",
    background: "bg-blue-100 dark:bg-blue-500/20",
  },
  交通費: {
    icon: "lucide:train-high-speed",
    color: "text-green-600 dark:text-green-400",
    background: "bg-green-100 dark:bg-green-500/20",
  },
  光熱費: {
    icon: "lucide:lightbulb",
    color: "text-yellow-600 dark:text-yellow-400",
    background: "bg-yellow-100 dark:bg-yellow-500/20",
  },
  通信費: {
    icon: "lucide:wifi",
    color: "text-purple-600 dark:text-purple-400",
    background: "bg-purple-100 dark:bg-purple-500/20",
  },
};

const defaultStyle = {
  icon: "lucide:receipt",
  color: "text-gray-600 dark:text-gray-400",
  background: "bg-gray-100 dark:bg-gray-500/20",
};

export default function CategoryIcon({
  category,
  size = "md",
}: CategoryIconProps) {
  const style = categoryStyles[category] ?? defaultStyle;

  const sizeClass = size === "sm" ? "h-10 w-10 text-xl" : "h-11 w-11 text-2xl";

  return (
    <div
      className={`flex shrink-0 items-center justify-center rounded-xl ${sizeClass} ${style.background} ${style.color}`}
    >
      <Icon icon={style.icon} />
    </div>
  );
}
