---
title: "Neural networks, CNNs and object detection"
description: "Back-propagation in vectorised form, convolutional networks, LeNet-5 and the YOLO output."
order: 4
layout: theory
kicker: "Theory · 4"
---

Applied in [Lab 6](../../labs/lab-6-neural-network/) (a network written from scratch), [Lab 8](../../labs/lab-8-lenet-5/) (LeNet-5), and [Lab 9](../../labs/lab-9-yolo-detection/) (YOLO).

## A three-layer network

Layer 0 is the input, layer 1 is hidden and layer 2 is the output. For a batch of $$m$$ samples stored as columns,

$$Z^{[l]} = W^{[l]} A^{[l-1]} + b^{[l]}, \qquad A^{[l]} = \sigma\big(Z^{[l]}\big), \qquad A^{[0]} = X,$$

with $$\sigma(z) = 1/(1+e^{-z})$$ and $$\sigma'(z) = \sigma(z)\big(1-\sigma(z)\big)$$. Putting each sample in a column (the shape is `(features, samples)`) makes the equations match the slides; most frameworks use the transpose.

## Loss and back-propagation

For $$C$$ independent output classes the loss of one sample is the logistic regression (binary cross-entropy) loss summed over the outputs,

$$L(y, \hat y) = -\sum_{c=1}^{C}\Big[\,y_c \log \hat y_c + (1-y_c)\log(1-\hat y_c)\Big],$$

and the cost is its mean over the samples. With a sigmoid output the derivative of the loss with respect to $$z^{[2]}$$ is remarkably simple, because the factor $$\sigma'$$ cancels:

$$\delta^{[2]} = \hat y - y.$$

(With a squared error, $$\sigma'(z^{[2]})$$ would remain and the gradient would vanish for a saturated wrong answer; that is the reason to prefer cross-entropy.) The error is then propagated back one layer at a time,

$$\delta^{[1]} = \big(W^{[2]\mathsf T}\,\delta^{[2]}\big) \odot \sigma'\big(Z^{[1]}\big),$$

and the gradients, already averaged over the batch, are

$$\frac{\partial J}{\partial W^{[l]}} = \frac{1}{m}\,\delta^{[l]} A^{[l-1]\mathsf T}, \qquad \frac{\partial J}{\partial b^{[l]}} = \frac{1}{m}\sum_{i} \delta^{[l]}_{:,i}.$$

Each parameter is updated by gradient descent, $$W \leftarrow W - \alpha\,\partial J/\partial W$$.

> **Practical points.** Initialise the weights small and random (not zero, or all hidden neurons stay identical). Normalise the inputs (RGB divided by 255) so the sigmoid is not saturated. With very unbalanced classes, build each mini-batch with the same number of samples per class.
{: .warn}

## Convolutional networks

A **convolution layer** slides $$n_f$$ small filters over the image. The same weights are used at every position, so the number of parameters does not depend on the image size, and a pattern is detected wherever it appears. For a layer with $$n_f$$ filters of size $$k\times k$$ on $$c$$ input channels,

$$\text{parameters} = n_f\,(k^2 c + 1), \qquad \text{output size} = \frac{N - k + 2p}{s} + 1,$$

where $$p$$ is the padding and $$s$$ the stride. A **pooling layer** reduces the resolution by taking the average (or the maximum) of each $$2\times 2$$ window, which adds a little tolerance to small translations.

### LeNet-5

The network of LeCun for handwritten digits has 61,706 parameters:

<figure><img src="lenet.png" alt="LeNet-5 as implemented in the lab."><figcaption>LeNet-5 as implemented in the lab.</figcaption></figure>


| Layer | Computation | Parameters |
|:---|:---|---:|
| Conv 1 | $$6\,(5\cdot 5\cdot 1 + 1)$$ | 156 |
| Conv 3 | $$16\,(5\cdot 5\cdot 6 + 1)$$ | 2,416 |
| Conv 5 | $$120\,(5\cdot 5\cdot 16 + 1)$$ | 48,120 |
| Dense 84 | $$120\cdot 84 + 84$$ | 10,164 |
| Dense 10 | $$84\cdot 10 + 10$$ | 850 |
| **Total** | | **61,706** |

The pooling layers have no parameters. The last layer uses a softmax and the categorical cross-entropy loss, since a digit belongs to exactly one class.

## Object detection with YOLO

A classifier answers "what is in the image?". A **detector** must also say *where*. YOLO (you only look once) does it in one forward pass of a fully convolutional network. The image is divided into a grid, and for each cell the network predicts a vector of features. In the robot-soccer version used in the lab, each cell has

$$x = [\,t_b,\; t_{xb},\; t_{yb},\; t_{wb},\; t_{hb},\; t_p,\; t_{xp},\; t_{yp},\; t_{wp},\; t_{hp}\,]^{\mathsf T},$$

the *objectness* $$t$$, the position of the centre, and the size of the bounding box, for the ball ($$b$$) and for a goalpost ($$p$$). The raw outputs are turned into quantities in pixels:

$$p = \sigma(t), \qquad c_x = (j + \sigma(t_x))\,s, \qquad c_y = (i + \sigma(t_y))\,s, \qquad w = p_w\,e^{t_w}, \qquad h = p_h\,e^{t_h},$$

where $$(i, j)$$ is the row and the column of the cell, $$s$$ is the cell size in pixels, and $$(p_w, p_h)$$ is the **anchor box**, a typical size for that object. The exponential keeps the size positive, and predicting a *correction* to the anchor makes the training easier.

Since there is at most one ball in the field, the detection is the cell with the largest ball probability. For the goalposts the two cells with the largest post probabilities are taken. Without **non-maximum suppression**, the second cell can be a neighbour of the first, describing the same post; this is a known weak point of such a simplified decoder.

The convolutional blocks of the lab network use **batch normalisation** (normalise each channel over the batch, which stabilises training), **leaky ReLU** ($$\max(z, 0.1z)$$, which avoids dead neurons) and a **skip connection** (the output of layer 6 is also fed, after a $$1\times 1$$ convolution, to the final concatenation, so that fine details survive the deeper layers).
