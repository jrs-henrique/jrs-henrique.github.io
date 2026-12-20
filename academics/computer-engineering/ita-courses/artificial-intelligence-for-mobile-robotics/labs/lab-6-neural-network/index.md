---
title: "Lab 6: Neural network from scratch"
description: "Forward and back propagation in NumPy, tested on simple functions and on colour segmentation for robot soccer."
order: 6
layout: code
kicker: "lab 06 / python + numpy"
tags: [neural network, back-propagation, logistic loss, colour segmentation]
---

## Problem

Write a three-layer neural network (input, one hidden layer and output, all sigmoid) with no deep-learning framework, only NumPy. Three experiments use it: two toy classifiers and the **colour segmentation** of a robot-soccer image into *green*, *white* and *undefined*. The loss is the multi-class logistic regression loss and the equations are in [Neural networks](../../theory/neural-networks/).

The data layout follows the slides: `inputs` is `(num_inputs, num_samples)` and `expected_outputs` is `(num_outputs, num_samples)`.

## Implementation

Everything is vectorised over the samples. `z[l]` and `a[l]` are lists indexed by layer; layer 0 is the input. The output error is $$\hat y - y$$ (cross-entropy with sigmoid) and the hidden error is $$W^{[2]\mathsf T}\delta^{[2]}\odot\sigma'(z^{[1]})$$.

<p class="file"><span>neural_network.py</span></p>

```python
# methods of class NeuralNetwork (the constructor and compute_cost were given)
def forward_propagation(self, inputs):

z = [None] * 3
a = [None] * 3
z[0] = inputs
a[0] = inputs
num_layers = 3

for l in range(num_layers):
  if l > 0:
    z[l] = self.weights[l] @ a[l-1] + self.biases[l]
    a[l] = sigmoid(z[l])

return z, a

def compute_gradient_back_propagation(self, inputs, expected_outputs):
weights_gradient = [None] * 3
biases_gradient = [None] * 3
errors = [None] * 3

z, a = self.forward_propagation(inputs)
errors[2] = a[2] - expected_outputs
errors[1] = self.weights[2].T @ errors[2] * sigmoid_derivative(z[1])
_, num_samples = inputs.shape

weights_gradient[1] = errors[1] @ a[0].T / num_samples
weights_gradient[2] = errors[2] @ a[1].T / num_samples
biases_gradient[1] = np.mean(errors[1], axis = 1).reshape(self.biases[1].shape)
biases_gradient[2] = np.mean(errors[2], axis = 1).reshape(self.biases[2].shape)

return weights_gradient, biases_gradient

def back_propagation(self, inputs, expected_outputs):
weights_gradient, biases_gradient = self.compute_gradient_back_propagation(inputs, expected_outputs)

self.weights[1] = self.weights[1] - self.alpha * weights_gradient[1]
self.weights[2] = self.weights[2] - self.alpha * weights_gradient[2]
self.biases[1] = self.biases[1] - self.alpha * biases_gradient[1]
self.biases[2] = self.biases[2] - self.alpha * biases_gradient[2]
```


## Experiments

### Toy classifiers

200 random points in $$[-5, 5]^2$$, 10 hidden neurons, learning rate 6, 1000 epochs of full-batch gradient descent. The labels come from `sum_gt_zero` (is $$x_1 + x_2 > 0$$?) and `xor` (is the product of the coordinates positive?).

<figure class="two"><img src="neural_net_classification_sum_gt_zero.png" alt=""><img src="neural_net_classification_xor.png" alt=""><figcaption>Decision regions of the network. Left: the sum function is learnt with a straight boundary. Right: the XOR needs two boundaries, and the network draws a bent cross.</figcaption></figure>


<figure class="two"><img src="cost_function_convergence_sum_gt_zero.png" alt=""><img src="cost_function_convergence_xor.png" alt=""><figcaption>Cost against epochs. Left: the linear problem is solved quickly (cost 0.005 at the end, 100% training accuracy). Right: XOR sits on a plateau at about 0.69 for the first ~100 epochs and only then goes down (0.067 at the end, 98% training accuracy).</figcaption></figure>


The plateau is informative: $$\ln 2 = 0.693$$ is the cost of answering "50%" for every point, which is the best a network can do until the hidden neurons have separated the quadrants. XOR is not linearly separable, so the hidden layer must first break the symmetry.

### Colour segmentation

The network has 3 inputs (RGB divided by 255), 20 hidden neurons and 2 outputs: `[1, 0]` for green, `[0, 1]` for white and `[0, 0]` for undefined. Each iteration trains on a mini-batch of 100 samples of **each** class (the field is mostly green, so a batch with the natural proportions would teach the network to say "green" to everything). After training, every pixel of the image goes through the network and is painted green, white or black (undefined, when the largest output is below 0.5).

<figure class="two"><img src="segmented_image.png" alt=""><img src="cost_function_convergence_segmentation.png" alt=""><figcaption>Left: the segmented picture (black means undefined). The grass and the lines are found well. Right: cost of the mini-batches along the 200 iterations; it is noisy because the batch changes at each step.</figcaption></figure>


## Discussion

- The mini-batch cost is noisy, but it goes down from 2.5 to about 0.05 in 200 iterations. The segmented image is good where colours are clean, but the white of the robots under shadow is classified as undefined (black), and so is the orange ball, which is correct since the ball is neither green nor white. More hidden neurons, more training or a different threshold would recover part of the white.
- The test cost printed by the base code (0.018) is **not** meaningful. In the base code the lists for the test set of the white and the undefined classes are cut from the list of *green* pixels (`whites_test = greens[...]`, `others_test = greens[...]`), so the "test set" is almost all grass. I kept the code as given for the lab, but I would not trust that number.
- A smaller note: RGB is a poor colour space for segmentation under changing light. A space that separates brightness from colour (HSV, YUV) makes the classes easier to separate.
