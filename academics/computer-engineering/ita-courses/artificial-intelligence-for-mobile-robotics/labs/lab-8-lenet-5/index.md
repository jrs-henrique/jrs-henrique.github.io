---
title: "Lab 8: LeNet-5 on MNIST"
description: "The classic convolutional network for handwritten digits, built and trained with Keras."
order: 7
layout: code
kicker: "lab 08 / python + keras"
tags: [CNN, LeNet-5, MNIST, Keras]
---

## Problem

Implement LeNet-5 with Keras exactly as in the table of the lab (the layers are in [Neural networks](../../theory/neural-networks/)), train it on MNIST (60,000 training and 10,000 test images of handwritten digits, padded from 28 × 28 to 32 × 32) and evaluate it. All the helper code (reading the files, training loop, evaluation) was given; the task was the function `make_lenet5()`.

## Implementation

<p class="file"><span>lenet5.py</span></p>

```python
def make_lenet5():
    model = Sequential()

    model.add(layers.Conv2D(filters=6, kernel_size=(5, 5), strides=(1, 1), activation=activations.tanh, input_shape=(32, 32, 1)))
    model.add(layers.AveragePooling2D(pool_size=(2, 2), strides=(2, 2)))
    model.add(layers.Conv2D(filters=16, kernel_size=(5, 5), strides=(1, 1), activation=activations.tanh, input_shape=(32, 32, 1)))
    model.add(layers.AveragePooling2D(pool_size=(2, 2), strides=(2, 2)))
    model.add(layers.Conv2D(filters=120, kernel_size=(5, 5), strides=(1, 1), activation=activations.tanh, input_shape=(32, 32, 1)))
    model.add(layers.Flatten())
    model.add(layers.Dense(units=84, activation=activations.tanh))
    model.add(layers.Flatten())
    model.add(layers.Dense(units=10, activation=activations.softmax))

    return model
```


Keras prints 61,706 parameters, the number I computed by hand in the theory note. The second `Flatten` before the output layer is redundant (the output of the dense layer is already a vector) and the repeated `input_shape` on later layers is ignored by Keras; they do no harm.

## Training

<p class="file"><span>training setup (fragment)</span></p>

```python
EPOCHS = 10
BATCH_SIZE = 128

# 80% of the 60,000 training images for training, 20% for validation
train_features, validation_features, train_labels, validation_labels = \
    train_test_split(train_features, train_labels, test_size=0.2, random_state=0)

model = make_lenet5()
model.compile(loss=keras.losses.categorical_crossentropy,
              optimizer=keras.optimizers.Adam(), metrics=['accuracy'])
```


The training used the Adam optimiser with a batch of 128, which gives 375 steps per epoch. Results of the 10 epochs (from the log of my run):

| Epoch | Train loss | Train acc. | Val. loss | Val. acc. |
|---:|---:|---:|---:|---:|
| 1 | 0.2310 | 93.37% | 0.0865 | 97.33% |
| 2 | 0.0812 | 97.55% | 0.0632 | 97.99% |
| 3 | 0.0588 | 98.25% | 0.0536 | 98.22% |
| 4 | 0.0491 | 98.42% | 0.0476 | 98.50% |
| 5 | 0.0385 | 98.84% | 0.0419 | 98.73% |
| 6 | 0.0320 | 98.99% | 0.0383 | 98.82% |
| 7 | 0.0264 | 99.19% | 0.0355 | 98.87% |
| 8 | 0.0238 | 99.22% | 0.0465 | 98.56% |
| 9 | 0.0204 | 99.35% | 0.0456 | 98.46% |
| 10 | 0.0186 | 99.39% | 0.0378 | 98.84% |

<figure class="two"><img src="tb_accuracy.png" alt=""><img src="tb_loss.png" alt=""><figcaption>TensorBoard curves per epoch: accuracy (left) and loss (right). Orange is the training set, blue is the validation set.</figcaption></figure>


## Evaluation on the test set

**Test accuracy: 98.79%** (test loss 0.0390).

<figure class="two"><img src="right_5.png" alt=""><img src="wrong_2_as_7.png" alt=""><figcaption>Left: a correct prediction (a 5, with the label printed in the title). Right: a 2 read as a 7.</figcaption></figure>


<figure><img src="wrong_9_as_4.png" alt="A 9 read as a 4."><figcaption>A 9 read as a 4.</figcaption></figure>


## Discussion

- Training accuracy keeps rising, but the validation accuracy peaks at epoch 7 (98.87%) and dips in epochs 8 and 9 while the training loss still falls: the first signs of over-fitting. A few more epochs would need regularisation or early stopping.
- The two errors shown are digits with unusual shapes, the kind that a person would also hesitate over. The convolutional filters see local strokes, and an unusual digit can look, locally, like another one.
- With 62 thousand parameters and a CPU, the 10 epochs took about five minutes (30 s per epoch).
