export const metrics = {
  accuracy: 0.943,
  precision: 0.921,
  recall: 0.958,
  f1Score: 0.939,
}

export const lossData = [
  { epoch: 1, trainLoss: 2.31, valLoss: 2.35 },
  { epoch: 2, trainLoss: 1.82, valLoss: 1.91 },
  { epoch: 3, trainLoss: 1.45, valLoss: 1.58 },
  { epoch: 4, trainLoss: 1.12, valLoss: 1.29 },
  { epoch: 5, trainLoss: 0.89, valLoss: 1.08 },
  { epoch: 6, trainLoss: 0.72, valLoss: 0.91 },
  { epoch: 7, trainLoss: 0.58, valLoss: 0.78 },
  { epoch: 8, trainLoss: 0.47, valLoss: 0.67 },
  { epoch: 9, trainLoss: 0.39, valLoss: 0.59 },
  { epoch: 10, trainLoss: 0.33, valLoss: 0.52 },
  { epoch: 11, trainLoss: 0.28, valLoss: 0.47 },
  { epoch: 12, trainLoss: 0.24, valLoss: 0.43 },
  { epoch: 13, trainLoss: 0.21, valLoss: 0.40 },
  { epoch: 14, trainLoss: 0.19, valLoss: 0.38 },
  { epoch: 15, trainLoss: 0.17, valLoss: 0.36 },
  { epoch: 16, trainLoss: 0.15, valLoss: 0.34 },
  { epoch: 17, trainLoss: 0.14, valLoss: 0.33 },
  { epoch: 18, trainLoss: 0.13, valLoss: 0.32 },
  { epoch: 19, trainLoss: 0.12, valLoss: 0.31 },
  { epoch: 20, trainLoss: 0.11, valLoss: 0.30 },
  { epoch: 21, trainLoss: 0.10, valLoss: 0.29 },
  { epoch: 22, trainLoss: 0.10, valLoss: 0.29 },
  { epoch: 23, trainLoss: 0.09, valLoss: 0.28 },
  { epoch: 24, trainLoss: 0.09, valLoss: 0.28 },
  { epoch: 25, trainLoss: 0.08, valLoss: 0.27 },
]

export type Prediction = {
  id: string
  input: string
  actual: string
  predicted: string
  confidence: number
  correct: boolean
  timestamp: string
}

export const predictions: Prediction[] = [
  {
    id: "pred-001",
    input: "img_2847.jpg",
    actual: "Gato",
    predicted: "Gato",
    confidence: 0.97,
    correct: true,
    timestamp: "2026-02-12 14:32:01",
  },
  {
    id: "pred-002",
    input: "img_1293.jpg",
    actual: "Perro",
    predicted: "Perro",
    confidence: 0.94,
    correct: true,
    timestamp: "2026-02-12 14:31:58",
  },
  {
    id: "pred-003",
    input: "img_0847.jpg",
    actual: "Ave",
    predicted: "Ave",
    confidence: 0.89,
    correct: true,
    timestamp: "2026-02-12 14:31:55",
  },
  {
    id: "pred-004",
    input: "img_3921.jpg",
    actual: "Gato",
    predicted: "Perro",
    confidence: 0.62,
    correct: false,
    timestamp: "2026-02-12 14:31:52",
  },
  {
    id: "pred-005",
    input: "img_5012.jpg",
    actual: "Perro",
    predicted: "Perro",
    confidence: 0.98,
    correct: true,
    timestamp: "2026-02-12 14:31:49",
  },
  {
    id: "pred-006",
    input: "img_7743.jpg",
    actual: "Ave",
    predicted: "Gato",
    confidence: 0.55,
    correct: false,
    timestamp: "2026-02-12 14:31:46",
  },
  {
    id: "pred-007",
    input: "img_1120.jpg",
    actual: "Perro",
    predicted: "Perro",
    confidence: 0.91,
    correct: true,
    timestamp: "2026-02-12 14:31:43",
  },
  {
    id: "pred-008",
    input: "img_8834.jpg",
    actual: "Gato",
    predicted: "Gato",
    confidence: 0.96,
    correct: true,
    timestamp: "2026-02-12 14:31:40",
  },
  {
    id: "pred-009",
    input: "img_4456.jpg",
    actual: "Ave",
    predicted: "Ave",
    confidence: 0.88,
    correct: true,
    timestamp: "2026-02-12 14:31:37",
  },
  {
    id: "pred-010",
    input: "img_6671.jpg",
    actual: "Perro",
    predicted: "Gato",
    confidence: 0.51,
    correct: false,
    timestamp: "2026-02-12 14:31:34",
  },
]

export const modelInfo = {
  name: "ResNet-50 v2",
  version: "3.1.4",
  dataset: "ImageNet-Custom",
  lastTrained: "2026-02-11 22:15:00",
  totalSamples: 48250,
  epochs: 25,
  status: "active" as const,
}
