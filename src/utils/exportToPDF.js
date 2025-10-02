// src/utils/exportToPDF.js
import { jsPDF } from 'jspdf';
import autoTable from 'jspdf-autotable';

export function exportWorkoutToPDF(weeklyPlan, name) {
  const doc = new jsPDF();

  doc.setFontSize(20);
  doc.text(`Treino de ${name}`, 14, 20);
  doc.setFontSize(12);
  doc.text('GymRPG — Seu treino personalizado 🏋️', 14, 30);

  let y = 40;
  Object.entries(weeklyPlan).forEach(([day, exercises]) => {
    doc.setFontSize(14);
    doc.text(day, 14, y);
    y += 10;

    const tableData = exercises.map(ex => [
      ex.name,
      ex.category,
      ex.level,
      ex.primaryMuscles.join(', ')
    ]);

    // ✅ Usa autoTable como função, não como método
    autoTable(doc, {
      startY: y,
      head: [['Exercício', 'Categoria', 'Nível', 'Músculos']],
      body: tableData,
      theme: 'grid',
      styles: { fontSize: 9, cellPadding: 2 },
      headStyles: { fillColor: [139, 92, 246] }
    });

    y = doc.lastAutoTable.finalY + 10;
  });

  doc.save(`treino-${name.replace(/\s+/g, '-')}.pdf`);
}