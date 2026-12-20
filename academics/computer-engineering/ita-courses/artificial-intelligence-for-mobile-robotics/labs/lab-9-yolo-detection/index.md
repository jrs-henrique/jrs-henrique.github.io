---
title: "Lab 9: Object detection with YOLO"
description: "A small convolutional network that finds the ball and the goalposts in robot-soccer images."
order: 8
layout: code
kicker: "lab 09 / python + keras + opencv"
tags: [YOLO, object detection, CNN, robot soccer]
---

## Problem

The robot-soccer team of ITA uses a YOLO-style network to find the **ball** and the **goalposts** in the image of the robot camera. In the lab I wrote the Keras model (so that its summary matches the table of the lab and the trained weights can be loaded) and the **decoder** that turns the network output into three detections: the ball and two goalpost candidates. The theory is in [Neural networks](../../theory/neural-networks/).

The input is a $$120\times 160$$ RGB image and the output is a $$15\times 20$$ grid with 10 numbers per cell: for the ball and for the post, an objectness score, the centre inside the cell, and the width and height of the box.

## The network

Ten convolutions (layers 1 to 6, 7A, 7B, 8 and 9), the first eight with batch normalisation and leaky ReLU. Three max-pooling layers with stride 2 reduce the grid from $$120\times 160$$ to $$15\times 20$$, and a skip connection (layer 7B, a $$1\times 1$$ convolution of the output of layer 6) is concatenated with the output of layer 8 before the last $$1\times 1$$ convolution. The layer names must match the ones in the file with the trained weights.

<p class="file"><span>make_detector_network.py</span></p>

```python
def make_detector_network(img_cols, img_rows):
    # Input layer
    input_image = Input(shape=(img_cols, img_rows, 3))
    # Layer 1
    layer = Conv2D(filters=8, kernel_size=(3, 3), strides=(1, 1), padding='same', name='conv_1', use_bias=False)(input_image)
    layer = BatchNormalization(name='norm_1')(layer)
    layer = LeakyReLU(alpha=0.1, name='leaky_relu_1')(layer)
    # Layer 2
    layer = Conv2D(filters=8, kernel_size=(3, 3), strides=(1, 1), padding='same', name='conv_2', use_bias=False)(layer)
    layer = BatchNormalization(name='norm_2')(layer)
    layer = LeakyReLU(alpha=0.1, name='leaky_relu_2')(layer)
    # Layer 3
    layer = Conv2D(filters=16, kernel_size=(3, 3), strides=(1, 1), padding='same', name='conv_3', use_bias=False)(layer)
    layer = BatchNormalization(name='norm_3')(layer)
    layer = LeakyReLU(alpha=0.1, name='leaky_relu_3')(layer)
    layer = MaxPooling2D(pool_size=(2, 2), strides=(2, 2), padding='same', name='max_pool_3')(layer)
    # Layer 4
    layer = Conv2D(filters=32, kernel_size=(3, 3), strides=(1, 1), padding='same', name='conv_4', use_bias=False)(layer)
    layer = BatchNormalization(name='norm_4')(layer)
    layer = LeakyReLU(alpha=0.1, name='leaky_relu_4')(layer)
    layer = MaxPooling2D(pool_size=(2, 2), strides=(2, 2), padding='same', name='max_pool_4')(layer)
    # Layer 5
    layer = Conv2D(filters=64, kernel_size=(3, 3), strides=(1, 1), padding='same', name='conv_5', use_bias=False)(layer)
    layer = BatchNormalization(name='norm_5')(layer)
    layer = LeakyReLU(alpha=0.1, name='leaky_relu_5')(layer)
    layer = MaxPooling2D(pool_size=(2, 2), strides=(2, 2), padding='same', name='max_pool_5')(layer)
    # Layer 6
    layer = Conv2D(filters=64, kernel_size=(3, 3), strides=(1, 1), padding='same', name='conv_6', use_bias=False)(layer)
    layer = BatchNormalization(name='norm_6')(layer)
    layer = LeakyReLU(alpha=0.1, name='leaky_relu_6')(layer)
    layer = MaxPooling2D(pool_size=(2, 2), strides=(1, 1), padding='same', name='max_pool_6')(layer)
    skip_connection = layer
    # Layer 7A
    layer = Conv2D(filters=128, kernel_size=(3, 3), strides=(1, 1), padding='same', name='conv_7A', use_bias=False)(layer)
    layer = BatchNormalization(name='norm_7A')(layer)
    layer = LeakyReLU(alpha=0.1, name='leaky_relu_7A')(layer)
    # Layer 8
    layer = Conv2D(filters=256, kernel_size=(3, 3), strides=(1, 1), padding='same', name='conv_8', use_bias=False)(layer)
    layer = BatchNormalization(name='norm_8')(layer)
    layer = LeakyReLU(alpha=0.1, name='leaky_relu_8')(layer)
    # Layer 7B
    skip_connection = Conv2D(filters=128, kernel_size=(1, 1), strides=(1, 1), padding='same', name='conv_7B', use_bias=False)(skip_connection)
    skip_connection = BatchNormalization(name='norm_7B')(skip_connection)
    skip_connection = LeakyReLU(alpha=0.1, name='leaky_relu_7B')(skip_connection)
    # Concatenating layers 7B and 8
    layer = concatenate([skip_connection, layer], name='concat')
    # Layer 9 (last layer)
    layer = Conv2D(10, (1, 1), strides=(1, 1), padding='same', name='conv_9', use_bias=True)(layer)
    model = Model(inputs=input_image, outputs=layer, name='ITA_YOLO')
    return model
```


The summary reports **445,346 parameters** (443,938 trainable; the rest are the running statistics of batch normalisation).

## Decoding the output

`preprocess_image` resizes the picture to $$160\times 120$$ and scales the colours to $$[0, 1]$$. `process_yolo_output` takes the cell with the highest ball probability, and the two cells with the highest post probabilities, and converts the numbers with the formulas of the theory note (the cell size is $$32$$ px in the original $$640\times 480$$ image, the anchors are $$5\times 5$$ for the ball and $$2\times 5$$ for a post).

<p class="file"><span>yolo_detector.py</span></p>

```python
# methods of class YoloDetector (detect() calls these two and was given)
def preprocess_image(self, image):
image = cv2.resize(image, (160, 120), interpolation=cv2.INTER_AREA)
image = np.array(image)
image = image / 255.0
image = np.reshape(image, (1, 120, 160, 3))
return image
def process_yolo_output(self, output):
coord_scale = 4 * 8  # coordinate scale used for computing the x and y coordinates of the BB's center
bb_scale = 640  # bounding box scale used for computing width and height
output = np.reshape(output, (15, 20, 10))  # reshaping to remove the first dimension
#YOLO logic
p_b = sigmoid(output[:, :, 0])
indice_max_b = np.argmax(p_b)
(i_b, j_b) = np.unravel_index(indice_max_b, p_b.shape)
p_ball = p_b[i_b, j_b]
x_b = (j_b+ sigmoid(output[i_b,j_b,1])) * coord_scale
y_b = (i_b+ sigmoid(output[i_b,j_b,2])) * coord_scale
(pw_b, ph_b) = (5, 5)
w_b = bb_scale * pw_b * np.exp(output[i_b,j_b,3])
h_b = bb_scale * ph_b * np.exp(output[i_b,j_b,4])
p_p1 = sigmoid(output[:, :, 5])
p_p2 = sigmoid(output[:, :, 5])
indice_max_p1 = np.argmax(p_p1)
(i_p1, j_p1) = np.unravel_index(indice_max_p1, p_p1.shape)
p_post1 = p_p1[i_p1, j_p1]
x_p1 = (j_p1+ sigmoid(output[i_p1,j_p1,6])) * coord_scale
y_p1 = (i_p1+ sigmoid(output[i_p1,j_p1,7])) * coord_scale
(pw_p1, ph_p1) = (2, 5)
w_p1 = bb_scale * pw_p1 * np.exp(output[i_p1,j_p1,8])
h_p1 = bb_scale * ph_p1 * np.exp(output[i_p1,j_p1,9])
p_p2[i_p1, j_p1] = 0
indice_max_p2 = np.argmax(p_p2)
(i_p2, j_p2) = np.unravel_index(indice_max_p2, p_p2.shape)
p_post2 = p_p2[i_p2, j_p2]
x_p2 = (j_p2+ sigmoid(output[i_p2,j_p2,6])) * coord_scale
y_p2 = (i_p2+ sigmoid(output[i_p2,j_p2,7])) * coord_scale
(pw_p2, ph_p2) = (2, 5)
w_p2 = bb_scale * pw_p2 * np.exp(output[i_p2,j_p2,8])
h_p2 = bb_scale * ph_p2 * np.exp(output[i_p2,j_p2,9])
ball_detection = (p_ball, x_b, y_b, w_b, h_b)
post1_detection = (p_post1, x_p1, y_p1, w_p1, h_p1)
post2_detection = (p_post2, x_p2, y_p2, w_p2, h_p2)
return ball_detection, post1_detection, post2_detection
```


## Results

The weights of the network were given; I ran the detector on the ten test images. A detection is drawn only if its probability is at least 0.5. Blue is the ball, green is the best post candidate and red is the second one.

<figure class="two"><img src="image1.png" alt=""><img src="image10.png" alt=""><figcaption>Left: a close ball, correctly boxed. Right: a ball in a blurred image, still found; the nearby white patch is not mistaken for the ball.</figcaption></figure>


<figure class="two"><img src="image7.png" alt=""><img src="image9.png" alt=""><figcaption>Both goalposts found (green and red).</figcaption></figure>


<figure><img src="image6.png" alt="A false positive: there is no goal in this picture, yet the network gives the green box a probability of 0.9998. The ball is correct."><figcaption>A false positive: there is no goal in this picture, yet the network gives the green box a probability of 0.9998. The ball is correct.</figcaption></figure>


## Discussion

- **Ball:** the probability is above 0.93 in nine of the ten images, including the blurred ones. In image 5 (a blurred field, with no ball that I can make out) it is 0.002, so nothing is drawn.
- **Goalposts:** in the three images without a goal (1, 3 and 10) the post probabilities are around $$10^{-3}$$ and nothing is drawn. The second candidate gets a high probability only in images 7, 8 and 9, where two posts are visible.
- **The failure is image 6:** the network is *confident* (0.9998) about a post where there is none, so no threshold would remove it. The natural fix is more training scenes with such backgrounds.
- The decoder always returns the best cell, so the second post is the second-best *cell*, which may be a neighbour of the first. Non-maximum suppression, or a minimum distance between the two cells, would avoid duplicates.
- On a CPU the inference takes about 0.1 s per image (the first call, 0.4 s, includes the start-up).
- The titles of the original images said "imagem"; I relabelled them for this page.
