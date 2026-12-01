#pragma once

#include <atomic>
#include <future>
#include <utility>

// The caller occupies one slot. Nested scans share the remaining slots.
class WorkerBudget {
public:
    explicit WorkerBudget(int workers) : available_(workers - 1) {}

    template<class F>
    auto submit(F task) {
        int slots = available_.load();
        while (slots > 0) {
            if (available_.compare_exchange_weak(slots, slots - 1)) {
                try {
                    return std::async(std::launch::async, [this, task = std::move(task)]() mutable {
                        struct Release {
                            std::atomic<int>& slots;
                            ~Release() { ++slots; }
                        } release{available_};
                        return task();
                    });
                } catch (...) {
                    ++available_;
                    throw;
                }
            }
        }
        return std::async(std::launch::deferred, std::move(task));
    }

private:
    std::atomic<int> available_;
};
