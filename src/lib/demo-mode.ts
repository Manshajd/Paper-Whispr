// Demo mode for interview - mocks all API calls
export const DEMO_MODE = true;

export const mockChats = [
  {
    id: 1,
    pdfName: "Introduction to AI.pdf",
    userId: "demo-user",
    fileKey: "demo-1",
    pdfUrl: "#",
    createdAt: new Date(),
  },
  {
    id: 2,
    pdfName: "Machine Learning Basics.pdf",
    userId: "demo-user",
    fileKey: "demo-2",
    pdfUrl: "#",
    createdAt: new Date(),
  },
];

export const mockMessages: Record<number, any[]> = {
  1: [
    {
      id: 1,
      chatId: 1,
      content: "What is artificial intelligence?",
      role: "user",
      createdAt: new Date(),
    },
    {
      id: 2,
      chatId: 1,
      content:
        "Artificial Intelligence (AI) is the intelligence demonstrated by machines, as opposed to the natural intelligence displayed by animals and humans. AI research has been defined as the field of study of intelligent agents, which refers to any system that perceives its environment and takes actions that maximize its chance of success at some goal. AI can be categorized into two main types: Narrow AI (designed for specific tasks) and General AI (theoretical AI that can understand and learn any intellectual task).",
      role: "system",
      createdAt: new Date(),
    },
    {
      id: 3,
      chatId: 1,
      content: "What are the main applications of AI?",
      role: "user",
      createdAt: new Date(),
    },
    {
      id: 4,
      chatId: 1,
      content:
        "AI has numerous applications across various industries:\n\n1. Healthcare - Medical imaging analysis, drug discovery, personalized treatment planning\n2. Finance - Risk assessment, fraud detection, algorithmic trading\n3. Transportation - Autonomous vehicles, route optimization\n4. Retail - Customer service chatbots, recommendation systems, inventory management\n5. Manufacturing - Predictive maintenance, quality control, process optimization\n6. Education - Personalized learning paths, automated grading\n7. Entertainment - Content recommendations, game AI\n8. Natural Language Processing - Translation, sentiment analysis, text generation",
      role: "system",
      createdAt: new Date(),
    },
  ],
  2: [
    {
      id: 1,
      chatId: 2,
      content: "What is supervised learning?",
      role: "user",
      createdAt: new Date(),
    },
    {
      id: 2,
      chatId: 2,
      content:
        "Supervised learning is a machine learning approach where the algorithm learns from labeled training data. Each training example consists of an input and its corresponding correct output (label). The algorithm learns to map inputs to outputs by finding patterns in the labeled data. Common supervised learning algorithms include linear regression, logistic regression, decision trees, and neural networks. Supervised learning is effective but requires large amounts of labeled data.",
      role: "system",
      createdAt: new Date(),
    },
  ],
};
