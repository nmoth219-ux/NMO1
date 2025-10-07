import React, { useState } from "react";
import { motion } from "framer-motion";
import Swal from "sweetalert2";
import "./App.css";

const inventions = [
  {
    title: "مصابيح الطاقة الشمسية الذكية",
    desc: "مصابيح تعمل بالطاقة الشمسية وتضيء تلقائياً عند الغروب، تقلل من استهلاك الكهرباء وتساهم في خفض انبعاثات الكربون.",
    img: "solar-lamp.png"
  },
  {
    title: "زراعة الأسطح الخضراء",
    desc: "تحويل أسطح المنازل إلى حدائق صغيرة تساهم في تنقية الهواء وتقليل درجات الحرارة في المدن.",
    img: "green-roof.png"
  },
  {
    title: "حاويات إعادة التدوير الذكية",
    desc: "حاويات تفرز النفايات أوتوماتيكياً وتقدم مكافآت رقمية للمستخدمين، مما يشجع على إعادة التدوير في المجتمع.",
    img: "smart-recycle.png"
  },
  {
    title: "مرشحات المياه المنزلية الطبيعية",
    desc: "مرشحات مصنوعة من الفحم النشط والرمل لتنقية المياه بطريقة طبيعية دون استخدام مواد كيميائية.",
    img: "water-filter.png"
  },
  {
    title: "دراجات كهربائية بمولدات ذاتية الشحن",
    desc: "دراجات كهربائية تشحن بطارياتها أثناء القيادة، مما يتيح تنقلات صديقة للبيئة ويقلل من الاعتماد على السيارات."
  }
];

function Quiz() {
  const [answer, setAnswer] = useState(null);

  const handleSubmit = () => {
    if (answer === "yes") {
      Swal.fire({
        title: "رائع!",
        text: "كل عمل صغير له أثر كبير. شكراً لمساعدتك في حماية كوكبنا 🌱",
        icon: "success",
        confirmButtonText: "استمر"
      });
    } else if (answer === "no") {
      Swal.fire({
        title: "لا بأس!",
        text: "نتمنى أن تلهمك أفكارنا للبدء بخطوة صغيرة قريباً.",
        icon: "info",
        confirmButtonText: "حسناً"
      });
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      className="quiz"
    >
      <h3>اختبار صغير: هل ستعتني بجزء صغير على الأقل من البيئة بعد رؤية مشروعنا اليوم؟</h3>
      <div className="quiz-options">
        <label>
          <input
            type="radio"
            name="commit"
            value="yes"
            checked={answer === "yes"}
            onChange={() => setAnswer("yes")}
          />
          نعم، سأبدأ بخطوة!
        </label>
        <label>
          <input
            type="radio"
            name="commit"
            value="no"
            checked={answer === "no"}
            onChange={() => setAnswer("no")}
          />
          ليس الآن
        </label>
      </div>
      <button className="quiz-btn" disabled={!answer} onClick={handleSubmit}>
        إرسال الإجابة
      </button>
    </motion.div>
  );
}

function App() {
  return (
    <div className="main-bg">
      <header className="header">
        <motion.h1
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          الاستدامة البيئية: ابتكارات لأجل كوكبنا
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2 }}
          className="lead"
        >
          دعونا نكتشف معاً أفكاراً وابتكارات تساعد في حماية الأرض وتدعم العيش الصديق للبيئة. كل فكرة هنا تحمل الأمل والتغيير الإيجابي!
        </motion.p>
      </header>
      <section className="inventions">
        {inventions.map((inv, idx) => (
          <motion.div
            key={idx}
            className="card"
            initial={{ opacity: 0, scale: 0.9, y: 40 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.6, delay: idx * 0.15 }}
          >
            {inv.img && (
              <img src={inv.img} alt={inv.title} className="card-img" />
            )}
            <h2>{inv.title}</h2>
            <p>{inv.desc}</p>
          </motion.div>
        ))}
      </section>
      <Quiz />
      <footer className="footer">
        <span>by: Sara Alqahtani</span>
      </footer>
    </div>
  );
}

export default App;