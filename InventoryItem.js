// name, type, quantity, price, quantity/price default to 0 so we don't break if missing
function InventoryItem ({ name, type, quantity = 0, price = 0 })
{
	const lowStockThreshold = 5;
	const valueThreshold = 1000;  // total value = quantity * price
	const totalValue = quantity * price;

	return (
		<div>
			<h2>{name} ({type})</h2>
			{/* warn when we're running low - under 5 */}
			{quantity < lowStockThreshold && (
				<Message>
					<p><span>⚠️</span> Low Stock! {quantity} remained.</p>
				</Message>
			)}
			{/* flag high-value items so we can secure them */}
			{totalValue > valueThreshold && (
				<Message>
					<p><span>💰</span> High value - consider extra protection!</p>
				</Message>
			)}
		</div>
	);
}
