function ts = questao2(sys)
% 2% settling time of the step response, found numerically.
[~, t] = step(sys);                  % time vector chosen by MATLAB
tf = 10 * max(t);                    % simulate 10x longer to be in steady state
[y, t] = step(sys, 0:0.001:tf);      % 1 ms grid -> precision of 1e-3 s

yss = y(end);
k = find(abs(y - yss) > 0.02 * abs(yss), 1, 'last');   % last time OUTSIDE the band
ts = t(k);
end
