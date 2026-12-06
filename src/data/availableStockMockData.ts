const images = [
	require("../../assets/pics/image1.png"),
	require("../../assets/pics/image2.png"),
	require("../../assets/pics/image3.png"),
	require("../../assets/pics/image4.png"),
];
const companyNames = ["Millmando", "GreenGrow", "SunHarvest", "TerraWorks"];

const stockItems = Array.from({ length: 10 }, (_, index) => ({
	img: images[index % images.length],
	cardTitle: `${companyNames[index % companyNames.length]}`,
	profit: Number((0.2 + ((index * 37) % 800) / 1000).toFixed(3)),
	percentage: Number((5 + ((index * 17) % 200) / 10).toFixed(1)),
	month: 1 + ((index * 7) % 12),
}));

export const availableStockMockData = {
	img: stockItems.map((item) => item.img),
	cardTitle: stockItems.map((item) => item.cardTitle),
	profit: stockItems.map((item) => item.profit),
	percentage: stockItems.map((item) => item.percentage),
	month: stockItems.map((item) => item.month),
};
