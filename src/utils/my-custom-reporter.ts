import type {
  FullConfig, FullResult, Reporter, Suite, TestCase, TestResult
} from '@playwright/test/reporter';

interface DiscordReporterOptions {
  webhookUrl: string;
  /** Chỉ gửi thông báo khi có test fail (mặc định: false) */
  onlyOnFailure?: boolean;
  /** Mention role/user khi fail (VD: '<@&ROLE_ID>' hoặc '<@USER_ID>') */
  mentionOnFailure?: string;
}

class DiscordReporter implements Reporter {
  private options: DiscordReporterOptions;
  private totalTests = 0;
  private passedTests = 0;
  private failedTests = 0;
  private skippedTests = 0;
  private failedDetails: { title: string; error: string }[] = [];
  private startTime!: Date;

  constructor(options: DiscordReporterOptions) {
    if (!options.webhookUrl) {
      throw new Error('Discord webhookUrl là bắt buộc!');
    }
    this.options = options;
  }

  onBegin(config: FullConfig, suite: Suite): void {
    this.totalTests = suite.allTests().length;
    this.startTime = new Date();
  }

  onTestEnd(test: TestCase, result: TestResult): void {
    switch (result.status) {
      case 'passed':
        this.passedTests++;
        break;
      case 'failed':
      case 'timedOut':
        this.failedTests++;
        this.failedDetails.push({
          title: test.title,
          error: (result.error?.message || 'Unknown error').substring(0, 200), // Cắt ngắn
        });
        break;
      case 'skipped':
        this.skippedTests++;
        break;
    }
  }

  async onEnd(result: FullResult): Promise<void> {
    // Nếu chỉ gửi khi fail và không có test nào fail → bỏ qua
    if (this.options.onlyOnFailure && this.failedTests === 0) {
      return;
    }

    const duration = Date.now() - this.startTime.getTime();
    const passRate = ((this.passedTests / this.totalTests) * 100).toFixed(1);
    const isAllPassed = this.failedTests === 0;

    // ---- Build message cho Discord ----
    const embed = {
      title: isAllPassed
        ? '✅ Playwright Tests — ALL PASSED'
        : '❌ Playwright Tests — HAS FAILURES',
      color: isAllPassed ? 0x2ecc71 : 0xe74c3c, // Xanh lá hoặc đỏ
      fields: [
        {
          name: '📊 Tổng quan',
          value: [
            `**Tổng:** ${this.totalTests}`,
            `**Passed:** ${this.passedTests} ✅`,
            `**Failed:** ${this.failedTests} ❌`,
            `**Skipped:** ${this.skippedTests} ⏭️`,
          ].join('\n'),
          inline: true,
        },
        {
          name: '⏱️ Thông tin',
          value: [
            `**Tỉ lệ pass:** ${passRate}%`,
            `**Thời gian:** ${(duration / 1000).toFixed(1)}s`,
            `**Trạng thái:** ${result.status}`,
          ].join('\n'),
          inline: true,
        },
      ],
      timestamp: new Date().toISOString(),
    };

    // Thêm danh sách test fail (tối đa 5)
    if (this.failedDetails.length > 0) {
      const failList = this.failedDetails
        .slice(0, 5)
        .map((t, i) => `**${i + 1}. ${t.title}**\n\`${t.error}\``)
        .join('\n\n');

      const extra = this.failedDetails.length > 5
        ? `\n\n_...và ${this.failedDetails.length - 5} test khác_`
        : '';

      embed.fields.push({
        name: '❌ Test thất bại',
        value: failList + extra,
        inline: false,
      });
    }

    // ---- Build request body ----
    const body: Record<string, unknown> = { embeds: [embed] };

    // Mention khi fail
    if (!isAllPassed && this.options.mentionOnFailure) {
      body.content = `${this.options.mentionOnFailure} Có test bị fail!`;
    }

    // ---- Gửi lên Discord ----
    try {
      const response = await fetch(this.options.webhookUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      });

      if (!response.ok) {
        console.error(`Discord webhook lỗi: ${response.status} ${response.statusText}`);
      } else {
        console.log('📨 Đã gửi báo cáo lên Discord!');
      }
    } catch (error) {
      console.error('Không thể gửi lên Discord:', error);
    }
  }
}

export default DiscordReporter;