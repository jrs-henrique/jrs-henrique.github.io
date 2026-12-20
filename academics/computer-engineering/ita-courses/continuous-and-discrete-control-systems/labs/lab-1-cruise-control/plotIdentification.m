% Load the experiment and compare it with the identified model.
load('data.mat');                       % struct 'data' with fields f, t, v
[m, b] = identificarCruiseControl(data.f, data.t, data.v);
fprintf('m = %.1f kg, b = %.2f N s/m\n', m, b);

% Analytic step response of the model (not computed from the measured v!)
vModel = (data.f / b) * (1 - exp(-b * data.t / m));

figure; hold on; grid on;
plot(data.t, data.v, 'b', 'LineWidth', 3);
plot(data.t, vModel, 'r--', 'LineWidth', 2);
xlabel('Time (s)'); ylabel('Speed (m/s)');
legend('Experiment', 'Model');
