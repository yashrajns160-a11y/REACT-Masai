import { Loader2 } from 'lucide-react';

const Loading = ({ message = 'Loading...' }) => {
  return (
    <div className="flex flex-col items-center justify-center py-20 text-gray-300">
      <Loader2 className="w-10 h-10 text-orange-500 animate-spin mb-3" />
      <p className="text-sm font-medium tracking-wide text-gray-400">
        {message}
      </p>
    </div>
  );
};

export default Loading;