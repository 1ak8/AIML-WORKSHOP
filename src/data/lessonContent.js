// Short lesson bodies for the reader.
// Each lesson follows the report's rule: one idea, one example, one next step.

export const lessonContent = {
  "what-is-ai": {
    intro:
      "AI is the goal of machines that behave intelligently. It is not a robot, and it is not one single technique — it is a label for a whole family of methods.",
    points: [
      "A goal, not a gadget: any system that makes useful decisions counts.",
      "Some AI follows hand-written rules; machine learning learns from examples instead.",
      "The useful question is not “is it AI?” but “what is it doing, and how would we know when it is wrong?”",
    ],
    example:
      "Your email spam filter is AI. Early versions followed rules; modern ones learn from the messages you mark as spam.",
    practice:
      "List three systems you used today that made a decision for you. For each, write what data it probably learned from.",
  },
  "ai-vs-ml": {
    intro:
      "The three words are nested. AI is the field, machine learning is the main method inside it, and deep learning is a family of ML built from neural networks.",
    points: [
      "Every deep-learning system is machine learning, and every ML system is AI.",
      "The reverse is false: a rule-based chess engine is AI but does not learn.",
      "Deep learning is not automatically better — it needs more data and compute.",
    ],
    example:
      "A chatbot is deep learning inside machine learning inside AI. A hand-coded thermostat is automation with no learning at all.",
    practice:
      "Draw three circles and place a spam filter, a chatbot and a rule-based calculator inside. Explain each placement in one line.",
  },
  "how-models-learn": {
    intro:
      "A model learns by looking at examples, making a guess, measuring the error, and adjusting. Training repeats that loop until the guesses are useful on data it has not seen.",
    points: [
      "Training data teaches; test data checks whether the lesson generalised.",
      "A model that memorises its training set is overfitting, not learning.",
      "The output is a prediction with uncertainty, not a fact.",
    ],
    example:
      "Show a model 1,000 photos labelled cat or dog. It adjusts until new, unlabelled photos land on the right side often enough to be useful.",
    practice:
      "Open the live demo above and add five points of each class. Then add one confusing point and watch the boundary move.",
  },
  regression: {
    intro:
      "Regression predicts a number: a price, a temperature, a score. The simplest version fits a line through the data and measures how far each real point sits from it.",
    points: [
      "The line is a guess; the distance from each point is the error.",
      "Training reduces the average error, not every single error.",
      "A good score on old data does not guarantee a good prediction tomorrow.",
    ],
    example:
      "Predict a house price from its size. The line gives a baseline; the real price is above or below it for reasons the model may not see.",
    practice:
      "Pick a number you could predict from one other number, like study hours and marks. Sketch the line by hand before touching a tool.",
  },
  "trees-and-knn": {
    intro:
      "A decision tree asks a series of yes/no questions. k-NN skips the questions and lets the closest examples vote. Both are classifiers you can draw on paper.",
    points: [
      "Trees are easy to explain but can memorise noise if grown too deep.",
      "k-NN has no training step; it pays at prediction time.",
      "Scale matters: a distance on one feature can drown out the others.",
    ],
    example:
      "To classify a fruit, a tree might ask “is it longer than 6 cm?” while k-NN looks at the five nearest fruits and takes the majority.",
    practice:
      "Take ten objects around you and classify them with three yes/no questions. Then try the nearest-neighbour rule instead.",
  },
  clustering: {
    intro:
      "Clustering finds groups without labels. The model groups examples that are close together, and you decide afterwards whether the groups mean anything.",
    points: [
      "No answer key: the model cannot tell you if a cluster is meaningful.",
      "The number of groups is a choice, not a discovery.",
      "Clusters are sensitive to scale and to how distance is defined.",
    ],
    example:
      "A shop groups customers by buying behaviour. The groups may be useful segments, or they may just be noise with neat names.",
    practice:
      "Group your last twenty songs by feel, without using genre. Name each group, then check whether a friend would group them the same way.",
  },
  "neural-networks": {
    intro:
      "A neural network stacks simple units that pass numbers forward and adjust their weights when the answer is wrong. Deep learning is many layers of that idea, trained on lots of data.",
    points: [
      "A weight is a learned dial, not a rule a human wrote.",
      "Transformers use attention to weigh which parts of the input matter most.",
      "Big models are impressive pattern machines, not reasoning engines with a world model.",
    ],
    example:
      "A translation model reads a sentence, weighs which words relate to which, and predicts the next word repeatedly until the sentence ends.",
    practice:
      "Write down one task where a pattern is enough, and one where you would need a real explanation. Compare them.",
  },
  chatbots: {
    intro:
      "A language model predicts the next token from the tokens before it. It can sound confident without checking whether the sentence is true.",
    points: [
      "Fluent does not mean correct; the model has no built-in fact-check.",
      "The prompt is part of the input, so a vague question gets a vague answer.",
      "Use it for drafts and explanations, and verify names, numbers and citations.",
    ],
    example:
      "Ask for a summary of a document you know well. The structure may be excellent while one detail is quietly invented.",
    practice:
      "Ask a chatbot for three facts about your town. Check each one against a source you trust and note which failed.",
  },
  ethics: {
    intro:
      "Accuracy is not the only test. A model can be right often and still treat people unfairly, leak private data, or fail badly for the group it saw least.",
    points: [
      "Bias enters through data, labels and the choice of what to measure.",
      "Collect the minimum data you need and say what you store.",
      "Keep a human decision in the loop for high-stakes cases.",
    ],
    example:
      "A hiring model trained on past hires may reproduce past exclusion. High overall accuracy can hide a much worse error rate for one group.",
    practice:
      "Take a model you use and list who is in its training data, who is missing, and what happens to the missing group.",
  },
  "next-30-days": {
    intro:
      "The first month is about finishing small things, not collecting courses. Read, draw, build one tiny project, then check it honestly.",
    points: [
      "Week 1: vocabulary. Week 2: one algorithm by hand. Week 3: deep learning basics. Week 4: build and test.",
      "A finished small project teaches more than three abandoned ambitious ones.",
      "Write down what failed and why — that is the portfolio story.",
    ],
    example:
      "A student builds a spam classifier on 200 labelled messages, reports accuracy and one failure case, then explains the result in five lines.",
    practice:
      "Choose one question you can answer with a small public dataset. Write the question and the decision it would support before writing code.",
  },
};
