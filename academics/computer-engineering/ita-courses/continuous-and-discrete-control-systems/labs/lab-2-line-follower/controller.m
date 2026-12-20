function [v, w] = controller(xr, yr, Kx, KyPrime, Kpsi, vMin, vMax, psirMax, x, y, psi)
% Line-following controller: follows the line y = yr and stops at x = xr.
% xr, yr   : reference point on the line
% Kx       : proportional gain of the frontal controller (1/tau)
% KyPrime  : constant part of the lateral position gain, wn / (2*xi)
% Kpsi     : angle (velocity) gain of the lateral controller, 2*xi*wn
% vMin     : minimum speed used when scheduling Ky
% vMax     : maximum commanded speed
% psirMax  : maximum reference angle (saturation)
% x, y, psi: current pose of the robot

% Frontal controller: P on x, saturated BEFORE the gain scheduling
v = Kx * (xr - x);
v = min(max(v, -vMax), vMax);

% Gain scheduling: Ky = Ky'/v keeps wn and xi of the lateral loop constant
% when v changes; |v| is bounded from below to avoid dividing by ~0
if abs(v) > vMin
    Ky = KyPrime / v;
else
    Ky = KyPrime / (vMin * sign(v));
end

% Lateral controller: outer position loop, inner angle loop
psir = Ky * (yr - y);
psir = min(max(psir, -psirMax), psirMax);   % keep |psi| < pi/2
w = Kpsi * (psir - psi);

end
