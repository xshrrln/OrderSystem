import Order from "../models/Order.js";
import Product from "../models/Product.js";
import PDFDocument from "pdfkit";
import fs from "fs";

export const getOrders = async (req, res) => {
  try {
    const orders = await Order.find()
      .populate("product")
      .populate("user");
    res.json(orders);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const addOrder = async (req, res) => {
  try {
    const { status } = req.body;
    // Find products not associated with any order
    const usedProductIds = await Order.distinct("product");
    const availableProducts = await Product.find({ _id: { $nin: usedProductIds } }).populate("user");
    if (!availableProducts.length) return res.status(400).json({ message: "No available products. All products are already associated with orders." });
    const product = availableProducts[0]; // Use the first available product
    const user = product.user;
    if (!user) return res.status(400).json({ message: "No user associated with the available product." });

    const lastOrder = await Order.findOne().sort({ orderId: -1 });
    const newOrderId = lastOrder ? lastOrder.orderId + 1 : 1;

    const order = new Order({
      orderId: newOrderId,
      status,
      product: product._id,
      user: user._id
    });
    await order.save();
    res.json(await order.populate(["product", "user"]));
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const generatePDF = async (req, res) => {
  try {
    const orders = await Order.find()
      .populate("product")
      .populate("user");

    const filtered = orders.filter(o => o.product && o.user);
    const doc = new PDFDocument();
    const filePath = `./orders_report_${Date.now()}.pdf`;
    const stream = fs.createWriteStream(filePath);
    doc.pipe(stream);

    // Title
    doc.fontSize(24).fillColor('#2c3e50').text("Order Management System", { align: "center" });
    doc.moveDown(0.5);
    doc.fontSize(18).fillColor('#34495e').text("Orders Report", { align: "center" });
    doc.moveDown();

    // Timestamp
    const timestamp = new Date().toLocaleString();
    doc.fontSize(12).fillColor('#666').text(`Generated on: ${timestamp}`, { align: "right" });
    doc.moveDown(2);

    // Table data
    const tableData = {
      headers: ["Order ID", "Status", "Product", "Price", "User", "Date"],
      rows: filtered.map(order => [
        `ORD${order.orderId.toString().padStart(3, "0")}`,
        order.status,
        order.product.name,
        `$${order.product.price}`,
        order.user.name,
        order.orderedDate.toLocaleDateString()
      ])
    };

    // Simple table implementation
    const startX = 50;
    const startY = doc.y;
    const rowHeight = 25;
    const colWidths = [80, 70, 100, 60, 100, 80];

    // Draw headers
    doc.fillColor('#2c3e50').fontSize(12).font('Helvetica-Bold');
    let currentX = startX;
    tableData.headers.forEach((header, i) => {
      doc.text(header, currentX, startY, { width: colWidths[i], align: 'center' });
      currentX += colWidths[i];
    });

    // Draw header line
    doc.strokeColor('#2c3e50').lineWidth(2).moveTo(startX, startY + 15).lineTo(currentX, startY + 15).stroke();

    // Draw rows
    doc.fillColor('#34495e').font('Helvetica');
    let currentY = startY + rowHeight;
    tableData.rows.forEach((row, rowIndex) => {
      currentX = startX;
      row.forEach((cell, colIndex) => {
        doc.text(cell, currentX, currentY, { width: colWidths[colIndex], align: 'center' });
        currentX += colWidths[colIndex];
      });
      currentY += rowHeight;

      // Draw row line
      doc.strokeColor('#bdc3c7').lineWidth(1).moveTo(startX, currentY - 5).lineTo(currentX, currentY - 5).stroke();
    });

    doc.end();
    stream.on("finish", () => {
      res.download(filePath);
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
