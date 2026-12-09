import { defineRoadmap, r, t } from './build';

const PY = 'https://docs.python.org/3/tutorial';
const KG = 'https://www.kaggle.com/learn';

export const dataAiPython = defineRoadmap(
  {
    id: 'data-ai-python',
    title: 'Data & AI (Python + ML basics)',
    description:
      'Learn to explore data and build your first machine-learning models with Python. Friendly, hands-on and grounded in real datasets.',
    icon: 'brain',
    color: '#db2777',
    category: 'Data & AI',
  },
  [
    {
      title: 'Python Fundamentals',
      description: 'Write clear Python: syntax, data structures, functions and modules.',
      topics: [
        t('Python Basics', 'Python', 90, 'Learn variables, types, control flow and functions.', 'Write a number-guessing game in the terminal.', [
          r('The Python Tutorial', `${PY}/`),
          r('Kaggle: Python', `${KG}/python`, 'course'),
        ]),
        t('Data Structures', 'Python', 75, 'Use lists, dicts, sets, tuples and comprehensions effectively.', 'Count word frequencies in a text file and print the top 10.', [
          r('Python: Data Structures', `${PY}/datastructures.html`),
        ]),
        t('Functions, Modules & Files', 'Python', 60, 'Organise code into modules and read/write files.', 'Split your word counter into a module with a CLI entry point.', [
          r('Python: Modules', `${PY}/modules.html`),
          r('Python: Input and Output', `${PY}/inputoutput.html`),
        ]),
        t('Classes & Errors', 'Python', 60, 'Model data with classes and handle exceptions gracefully.', 'Build a simple Inventory class with validation errors.', [
          r('Python: Classes', `${PY}/classes.html`),
          r('Python: Errors and Exceptions', `${PY}/errors.html`),
        ]),
        t('Virtual Environments & Jupyter', 'Python', 45, 'Manage dependencies with venv and explore data in notebooks.', 'Create a venv, install pandas and open a Jupyter notebook.', [
          r('Python: Virtual Environments', `${PY}/venv.html`),
          r('Project Jupyter', 'https://jupyter.org/'),
        ]),
      ],
    },
    {
      title: 'Math for Data Science',
      description: 'Just enough statistics and linear algebra to understand what models do.',
      topics: [
        t('Descriptive Statistics', 'Math', 75, 'Summarise data with mean, median, variance and distributions.', 'Compute summary stats for your monthly expenses by hand and in Python.', [
          r('Khan Academy: Statistics & Probability', 'https://www.khanacademy.org/math/statistics-probability', 'course'),
        ]),
        t('Probability Basics', 'Math', 75, 'Understand probability, conditional probability and Bayes’ rule.', 'Simulate coin flips and dice rolls to verify probabilities empirically.', [
          r('Khan Academy: Statistics & Probability', 'https://www.khanacademy.org/math/statistics-probability', 'course'),
        ]),
        t('Linear Algebra Intuition', 'Math', 90, 'Build intuition for vectors, matrices and transformations.', 'Implement matrix-vector multiplication by hand, then compare with NumPy.', [
          r('3Blue1Brown: Essence of Linear Algebra', 'https://www.3blue1brown.com/topics/linear-algebra', 'video'),
        ]),
      ],
    },
    {
      title: 'Data Analysis with NumPy & pandas',
      description: 'Load, clean, transform and summarise real datasets.',
      after: [0],
      topics: [
        t('NumPy Arrays', 'Data', 60, 'Use vectorised array operations instead of slow Python loops.', 'Normalise a matrix of exam scores using NumPy broadcasting.', [
          r('NumPy: The absolute basics for beginners', 'https://numpy.org/doc/stable/user/absolute_beginners.html'),
        ]),
        t('pandas DataFrames', 'Data', 90, 'Load CSVs and select, filter and sort tabular data.', 'Load a public CSV dataset and answer five questions about it.', [
          r('pandas: Getting started', 'https://pandas.pydata.org/docs/getting_started/index.html'),
          r('Kaggle: Pandas', `${KG}/pandas`, 'course'),
        ]),
        t('Data Cleaning', 'Data', 75, 'Handle missing values, duplicates, types and messy strings.', 'Clean a messy dataset and document every cleaning step.', [
          r('Kaggle: Data Cleaning', `${KG}/data-cleaning`, 'course'),
        ]),
        t('Grouping & Aggregation', 'Data', 60, 'Summarise data with groupby, pivot tables and merges.', 'Compute average sales per region and month from a sales dataset.', [
          r('pandas: User Guide', 'https://pandas.pydata.org/docs/user_guide/index.html'),
        ]),
        t('SQL for Data Analysis', 'SQL', 90, 'Query databases directly with SELECT, JOIN and GROUP BY.', 'Answer the same questions with SQL and pandas and compare.', [
          r('Kaggle: Intro to SQL', `${KG}/intro-to-sql`, 'course'),
          r('SQLBolt', 'https://sqlbolt.com/', 'interactive'),
        ]),
      ],
    },
    {
      title: 'Data Visualization',
      description: 'Tell clear stories with charts.',
      topics: [
        t('Matplotlib Basics', 'Data', 60, 'Create line, bar, scatter and histogram plots and customise them.', 'Plot your expense data with labelled axes and a title.', [
          r('Matplotlib documentation', 'https://matplotlib.org/stable/'),
        ]),
        t('Seaborn for Statistical Plots', 'Data', 45, 'Visualise distributions and relationships with concise code.', 'Make a pair plot and heatmap of a dataset’s correlations.', [
          r('seaborn tutorial', 'https://seaborn.pydata.org/tutorial.html'),
          r('Kaggle: Data Visualization', `${KG}/data-visualization`, 'course'),
        ]),
        t('Exploratory Data Analysis', 'Data', 120, 'Combine stats and charts to find patterns and questions in data.', 'Publish an EDA notebook on a dataset you find interesting.', [
          r('Kaggle Learn', KG, 'course'),
        ]),
      ],
    },
    {
      title: 'Machine Learning Basics',
      description: 'Train, evaluate and improve your first models.',
      after: [1, 2],
      topics: [
        t('What Is Machine Learning?', 'ML', 45, 'Understand supervised vs unsupervised learning, features and labels.', 'List three ML problems around you and identify their inputs and outputs.', [
          r('Google Machine Learning Crash Course', 'https://developers.google.com/machine-learning/crash-course', 'course'),
        ]),
        t('Your First Model with scikit-learn', 'ML', 90, 'Fit and predict with linear regression and decision trees.', 'Predict house prices with a decision tree.', [
          r('scikit-learn tutorials', 'https://scikit-learn.org/stable/tutorial/index.html'),
          r('Kaggle: Intro to Machine Learning', `${KG}/intro-to-machine-learning`, 'course'),
        ]),
        t('Train/Test Split & Metrics', 'ML', 60, 'Evaluate honestly with held-out data, accuracy, precision, recall and RMSE.', 'Compare two models on the same split and justify which is better.', [
          r('scikit-learn User Guide', 'https://scikit-learn.org/stable/user_guide.html'),
        ]),
        t('Classification', 'ML', 75, 'Predict categories with logistic regression, trees and k-NN.', 'Build a classifier for the Titanic dataset and submit to Kaggle.', [
          r('Kaggle Learn', KG, 'course'),
        ]),
        t('Clustering', 'ML', 60, 'Group unlabelled data with k-means and interpret the clusters.', 'Segment customers from a shopping dataset with k-means.', [
          r('scikit-learn User Guide', 'https://scikit-learn.org/stable/user_guide.html'),
        ]),
      ],
    },
    {
      title: 'Better Models',
      description: 'Improve results with feature engineering, validation and tuning.',
      topics: [
        t('Feature Engineering', 'ML', 75, 'Create and transform features that help models learn.', 'Add three engineered features and measure the improvement.', [
          r('Kaggle: Feature Engineering', `${KG}/feature-engineering`, 'course'),
        ]),
        t('Cross-Validation & Tuning', 'ML', 60, 'Tune hyperparameters reliably with cross-validation and grid search.', 'Tune a random forest with GridSearchCV.', [
          r('scikit-learn User Guide', 'https://scikit-learn.org/stable/user_guide.html'),
        ]),
        t('Pipelines & Avoiding Leakage', 'ML', 45, 'Bundle preprocessing and models so evaluation stays honest.', 'Rebuild your Titanic model as a scikit-learn Pipeline.', [
          r('Kaggle: Intermediate Machine Learning', `${KG}/intermediate-machine-learning`, 'course'),
        ]),
        t('Gradient Boosting', 'ML', 60, 'Use boosted trees, the go-to model for tabular data.', 'Compare XGBoost or LightGBM with your random forest.', [
          r('Kaggle: Intermediate Machine Learning', `${KG}/intermediate-machine-learning`, 'course'),
        ]),
      ],
    },
    {
      title: 'Deep Learning & Modern AI',
      description: 'Meet neural networks and today’s pretrained models.',
      topics: [
        t('Neural Networks Intuition', 'ML', 60, 'Understand neurons, layers, loss and gradient descent.', 'Watch the series and explain backpropagation in your own words.', [
          r('3Blue1Brown: Neural Networks', 'https://www.3blue1brown.com/topics/neural-networks', 'video'),
        ]),
        t('Deep Learning with PyTorch', 'ML', 120, 'Build and train a small network with tensors, modules and optimisers.', 'Train an image classifier on Fashion-MNIST.', [
          r('PyTorch Tutorials', 'https://pytorch.org/tutorials/', 'course'),
          r('Kaggle: Intro to Deep Learning', `${KG}/intro-to-deep-learning`, 'course'),
        ]),
        t('Pretrained Models & Transformers', 'ML', 90, 'Use pretrained models for text and images instead of training from scratch.', 'Build a sentiment classifier using a pretrained transformer.', [
          r('Hugging Face Learn', 'https://huggingface.co/learn', 'course'),
        ]),
        t('Practical Deep Learning', 'ML', 180, 'Learn a top-down, code-first approach to deep learning.', 'Complete the first lesson and deploy your model as a small demo.', [
          r('fast.ai: Practical Deep Learning', 'https://course.fast.ai/', 'course'),
        ]),
      ],
    },
    {
      title: 'Projects & Portfolio',
      description: 'Turn your skills into shareable, end-to-end projects.',
      after: [5],
      topics: [
        t('Model Deployment Basics', 'ML', 90, 'Serve a trained model behind a simple API or web app.', 'Wrap your model in a FastAPI endpoint or Streamlit app.', [
          r('FastAPI docs', 'https://fastapi.tiangolo.com/'),
          r('Streamlit docs', 'https://docs.streamlit.io/'),
        ]),
        t('Responsible AI', 'ML', 45, 'Consider bias, fairness, privacy and explainability in your models.', 'Write a model card for one of your projects.', [
          r('Google ML Crash Course', 'https://developers.google.com/machine-learning/crash-course', 'course'),
        ]),
        t('Capstone: End-to-End ML Project', 'ML', 240, 'Go from question to dataset to model to deployed demo.', 'Pick a dataset you care about and publish the full project on GitHub.', [
          r('Kaggle Learn', KG, 'course'),
        ]),
      ],
    },
  ],
);
