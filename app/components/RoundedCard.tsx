interface RoundedCardProps {
  className?: string | undefined;
  title: string;
  description: string;
}

export default function RoundedCard({ className, title, description }: RoundedCardProps) {
  return (
    <div className={`flex flex-col justify-center items-center ${className} bg-white rounded-lg shadow-lg border border-gray-300 p-4 w-80 h-48`}>
      <h2 className="text-lg font-bold text-gray-800">{title}</h2>
      <div className="my-2"></div>
      <p className="text-md text-gray-600">
        {description}
      </p>
    </div>
  )
}