const CustomTooltip = ({ active, payload }) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-white shadow-md rounded-lg p-2 border border-gray-300">
        <p className="text-xs font-semibold text-purple-800 mb-1">
          {payload[0].name} {/* X-axis label */}
        </p>
        <p className="text-sm text-gray-600">
          Amount:{" "}
          <span className="text-sm font-medium text-gray-900">
            ${payload[0].value} {/* Y-axis value */}
          </span>
        </p>
      </div>
    );
  }
  return null; // explicitly return null when tooltip is inactive
};

export default CustomTooltip;
