type PostCardProps = {
    name: string;
    role: string;
    content: string;
    createdAt?: number;
  };
  
  function formatTime(timestamp?: number) {
    if (!timestamp) return "Just now";
  
    const diff = Date.now() - timestamp;
    const minutes = Math.floor(diff / 60000);
  
    if (minutes < 1) return "Just now";
    if (minutes < 60) return `${minutes} min ago`;
  
    const hours = Math.floor(minutes / 60);
    if (hours < 24) return `${hours}h ago`;
  
    const days = Math.floor(hours / 24);
    return `${days}d ago`;
  }
  
  export default function PostCard({
    name,
    role,
    content,
    createdAt,
  }: PostCardProps) {
    return (
        <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6 hover:border-gray-600 transition-all duration-300 ease-out">
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 rounded-full bg-gradient-to-br from-purple-500 to-blue-500 flex items-center justify-center font-semibold">
            {name.charAt(0)}
          </div>
  
          <div className="flex-1">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="font-semibold text-lg">{name}</h2>
                <p className="text-gray-400 text-sm">{role}</p>
              </div>
              <span className="text-xs text-gray-500">
                {formatTime(createdAt)}
              </span>
            </div>
  
            <p className="mt-4 text-gray-200 leading-relaxed">
              {content}
            </p>
          </div>
        </div>
      </div>
    );
  }