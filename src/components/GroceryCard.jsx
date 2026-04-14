import {AlertCircle, CheckCircle2, Clock, Tag} from 'lucide-react';


export const GroceryCard = ({ item }) => {
  const priority = item.priority || "low";
  const dueDate = item.due_date
    ? new Date(item.due_date).toLocaleDateString("en-IN", {
        day: "numeric",
        month: "short",
        year: "numeric",
      })
    : null;

  const PRIORITY_DOT = {
    high: "bg-red-500",
    medium: "bg-amber-500",
    low: "bg-emerald-500",
  };

  const PRIORITY_STYLES = {
  high: 'bg-red-100 text-red-700 border-red-200',
  medium: 'bg-amber-100 text-amber-700 border-amber-200',
  low: 'bg-emerald-100 text-emerald-700 border-emerald-200',
};

  return (
    <div
      className={`bg-white/90 rounded-2xl border p-4 shadow-sm hover:shadow-md transition-all hover:-translate-y-0.5 ${item.purchased ? "opacity-60" : ""}`}
    >
      <div className="flex items-start justify-between gap-2">
        <div className="flex items-start gap-3 flex-1 min-w-0">
          <div
            className={`mt-0.5 w-2 h-2 rounded-full shrink-0 ${PRIORITY_DOT[priority]}`}
          />
          <div className="flex-1 min-w-0">
            <h3
              className={`font-semibold text-gray-800 text-sm leading-snug ${item.purchased ? "line-through text-gray-400" : ""}`}
            >
              {item.name}
            </h3>
            {item.category_id?.name && (
              <div className="flex items-center gap-1 mt-1 text-xs text-gray-400">
                <Tag size={10} />
                {item.category_id.name}
              </div>
            )}
          </div>
        </div>

        <span
          className={`shrink-0 text-xs px-2 py-0.5 rounded-full border font-medium ${PRIORITY_STYLES[priority]}`}
        >
          {priority}
        </span>
      </div>

      <div className="mt-3 flex items-center justify-between">
        <div className="flex items-center gap-3 text-xs text-gray-500">
          <span className="bg-gray-100 px-2 py-0.5 rounded-md font-medium">
            {item.quantity} {item.unit}
          </span>
          {dueDate && (
            <div className="flex items-center gap-1">
              <Clock size={11} />
              {dueDate}
            </div>
          )}
        </div>
        {item.purchased ? (
          <CheckCircle2 size={16} className="text-emerald-500" />
        ) : (
          <AlertCircle size={16} className="text-gray-300" />
        )}
      </div>

      {item.notes && (
        <p className="mt-2 text-xs text-gray-400 italic truncate">
          {item.notes}
        </p>
      )}
    </div>
  );
};
